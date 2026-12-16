import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { BUSCA_JUSTICA, CASO_FUNDO } from "@/data/busca-justica";
import { photoCredit } from "@/lib/photo-credit";

/** Flat silhouettes in the site's palette, one per event, in the order of the data module. */
const FIGURES: ReactNode[] = [
  <path key="local" fillRule="evenodd" d="M24 4C15.7 4 9 10.6 9 18.8 9 30 24 44 24 44s15-14 15-25.2C39 10.6 32.3 4 24 4Zm0 20.5a6 6 0 1 1 0-12 6 6 0 0 1 0 12Z" />,
  <g key="camera"><circle cx="12" cy="10" r="5" /><circle cx="25" cy="10" r="5" /><rect x="4" y="16" width="27" height="20" rx="3" /><path d="M33 23 44 16v20l-11-7Z" /><rect x="10" y="38" width="4" height="6" /><rect x="21" y="38" width="4" height="6" /></g>,
  <g key="distintivo"><path d="M24 4 40 10v12c0 10-6.8 18.4-16 22C14.8 40.4 8 32 8 22V10Z" /><path d="M11 39 39 8" className="stroke-background" strokeWidth="4.5" strokeLinecap="round" /></g>,
  <path key="nota" fillRule="evenodd" d="M11 4h18l9 9v31H11ZM29 6v8h8ZM16 20h17v3H16Zm0 6h17v3H16Zm0 6h17v3H16Zm0 6h10v3H16Z" />,
  <g key="pena" transform="rotate(35 24 24)"><path d="M17 1h14v4H17Z" /><path fillRule="evenodd" d="M18 7h12l5 17-11 22L13 24Zm6 13a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Zm-.8 8h1.6v13h-1.6Z" /></g>,
  <g key="martelo"><g transform="rotate(-38 24 22)"><rect x="12" y="6" width="24" height="13" rx="2" /><rect x="10" y="4" width="4" height="17" rx="1" /><rect x="34" y="4" width="4" height="17" rx="1" /><rect x="22" y="19" width="4" height="24" rx="2" /></g><rect x="3" y="39" width="19" height="6" rx="1.5" /></g>,
  <g key="balanca"><circle cx="24" cy="6" r="3" /><rect x="22.4" y="7" width="3.2" height="32" /><rect x="7" y="10" width="34" height="3" rx="1.5" /><path d="M13 40h22v4H13Z" /><path d="M2 28h16a8 8 0 0 1-16 0Zm28 0h16a8 8 0 0 1-16 0Z" /><path d="M10 12 3 28m7-16 7 16m21-16-7 16m7-16 7 16" stroke="currentColor" strokeWidth="1.3" fill="none" /></g>,
];
/** Ribbon stretches alternate the palette, as in the author's reference. */
const RIBBON = ["stroke-primary", "stroke-clay", "stroke-ochre"] as const;

type Point = { x: number; y: number };
/** `horizontal` is the single left-to-right wave of wide screens; otherwise the wave runs down the page. */
type Geometry = { width: number; height: number; horizontal: boolean; points: Point[] };

const ribbonWidth = (width: number) => (width < 520 ? 18 : width < 1024 ? 22 : 30);

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** The markers plus a lead-in and a lead-out, so the wave enters and leaves at the edges of the composition. */
function waveNodes(geometry: Geometry): Point[] {
  const { points, horizontal, width, height } = geometry;
  const first = points[0];
  const last = points[points.length - 1];
  if (!first || !last) return [];
  const second = points[1] ?? first;
  const beforeLast = points[points.length - 2] ?? last;
  return horizontal
    ? [{ x: 0, y: second.y }, ...points, { x: width, y: beforeLast.y }]
    : [{ x: second.x, y: 0 }, ...points, { x: beforeLast.x, y: height }];
}

/** Half a wave between two nodes: it only ever advances along the main axis, easing into each crest and trough. */
function segmentPath(from: Point, to: Point, horizontal: boolean) {
  if (horizontal) {
    const middle = (from.x + to.x) / 2;
    return `M ${from.x} ${from.y} C ${middle} ${from.y}, ${middle} ${to.y}, ${to.x} ${to.y}`;
  }
  const middle = (from.y + to.y) / 2;
  return `M ${from.x} ${from.y} C ${from.x} ${middle}, ${to.x} ${middle}, ${to.x} ${to.y}`;
}

/** Seconds one event takes to draw, so a fast scroll still unfolds in order instead of all at once. */
const SLOT_SECONDS = { horizontal: 1.5, vertical: 2 };
/** Share of the screen height the wave (or, on narrow screens, each marker) crosses before it is complete. */
const TRAVEL = { horizontal: 0.45, vertical: 0.8 };

/** Scroll-linked, one-way: scrolling sets how far each event may go; the drawing follows event by event at a steady pace. */
function useCaminho(count: number) {
  const containerRef = useRef<HTMLOListElement>(null);
  const markerRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [geometry, setGeometry] = useState<Geometry | null>(null);
  const [reveal, setReveal] = useState<number[] | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const furthest = Array.from({ length: count }, () => 0);
    const displayed = Array.from({ length: count }, () => 0);
    let frame = 0;
    let pace = 0;
    let lastTick = 0;
    let slotSeconds = SLOT_SECONDS.vertical;
    let lastGeometry = "";
    let lastReveal = "";
    const publish = () => {
      const revealKey = displayed.map((value) => value.toFixed(3)).join(",");
      if (revealKey !== lastReveal) {
        lastReveal = revealKey;
        setReveal([...displayed]);
      }
    };
    const tick = (now: number) => {
      const elapsed = Math.min(0.05, lastTick ? (now - lastTick) / 1000 : 0.016);
      lastTick = now;
      let pending = false;
      for (let index = 0; index < count; index += 1) {
        const target = furthest[index] ?? 0;
        const current = displayed[index] ?? 0;
        // An event starts only when the one before it is almost complete.
        if (index > 0 && (displayed[index - 1] ?? 0) < 0.9) {
          pending ||= target > current;
          continue;
        }
        if (target > current) {
          displayed[index] = Math.min(target, current + elapsed / slotSeconds);
          pending = true;
        }
      }
      publish();
      if (pending) pace = requestAnimationFrame(tick);
      else { pace = 0; lastTick = 0; }
    };
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = container.getBoundingClientRect();
        const rects = markerRefs.current.slice(0, count).map((marker) => marker?.getBoundingClientRect());
        if (rects.some((rect) => !rect)) return;
        const centers = rects.map((rect) => ({ x: (rect?.left ?? 0) + (rect?.width ?? 0) / 2, y: (rect?.top ?? 0) + (rect?.height ?? 0) / 2 }));
        const horizontal = centers.length > 1 && centers.every((center, index) => index === 0 || center.x > (centers[index - 1]?.x ?? 0) + 8);
        const next: Geometry = {
          width: Math.round(box.width),
          height: Math.round(box.height),
          horizontal,
          points: centers.map((center) => ({ x: Math.round(center.x - box.left), y: Math.round(center.y - box.top) })),
        };
        const geometryKey = JSON.stringify(next);
        if (geometryKey !== lastGeometry) {
          lastGeometry = geometryKey;
          setGeometry(next);
        }
        if (preference.matches) {
          if (lastReveal !== "full") {
            lastReveal = "full";
            setReveal(null);
          }
          return;
        }
        const viewport = window.innerHeight;
        slotSeconds = horizontal ? SLOT_SECONDS.horizontal : SLOT_SECONDS.vertical;
        const waveY = centers.reduce((sum, center) => sum + center.y, 0) / centers.length;
        centers.forEach((center, index) => {
          const progress = horizontal
            ? clamp(clamp((viewport * 0.9 - waveY) / (viewport * TRAVEL.horizontal)) * count - index)
            : clamp((viewport * 0.9 - center.y) / (viewport * TRAVEL.vertical));
          furthest[index] = Math.max(furthest[index] ?? 0, progress);
        });
        if (!pace) pace = requestAnimationFrame(tick);
      });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(container);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    preference.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(pace);
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      preference.removeEventListener("change", update);
    };
  }, [count]);

  return { containerRef, markerRefs, geometry, reveal };
}

export function LinhaDoTempoJustica() {
  const { events, title, subtitle } = BUSCA_JUSTICA;
  const { containerRef, markerRefs, geometry, reveal } = useCaminho(events.length);
  // Before the first measurement (and with reduced motion) everything is fully visible.
  const slot = (index: number) => reveal?.[index] ?? 1;
  const ease = (value: number) => value * value * (3 - 2 * value);
  const shown = (index: number) => ease(clamp((slot(index) - 0.4) / 0.6));
  const nodes = geometry ? waveNodes(geometry) : [];
  /** Stretch `index` arrives at event `index`; the last one leaves the final event towards the edge. */
  const drawn = (index: number) => (index < events.length ? clamp(slot(index) / 0.6) : clamp((slot(events.length - 1) - 0.6) / 0.4));

  return (
    <section className="caminho-justica my-14 border-y border-primary/40" aria-labelledby="busca-justica-title">
      <div className="caminho-justica-bg" aria-hidden="true">
        <img src={CASO_FUNDO.src} alt="" loading="lazy" decoding="async" />
        <span className="caminho-justica-scrim" />
        <span className="caminho-justica-grain" />
      </div>
      <div className="caminho-justica-content">
        <div className="caminho-justica-heading text-center">
          <h3 id="busca-justica-title" className="font-display text-3xl uppercase leading-tight sm:text-4xl">{title}</h3>
          <p className="mt-3 font-kicker text-sm uppercase opacity-85">{subtitle}</p>
        </div>
        <ol ref={containerRef} className="caminho-justica-grid relative" data-path-ready={geometry ? "true" : "false"} data-wave={geometry?.horizontal ? "horizontal" : "vertical"}>
          {geometry && (
            <svg className="pointer-events-none absolute inset-0" width={geometry.width} height={geometry.height} viewBox={`0 0 ${geometry.width} ${geometry.height}`} fill="none" aria-hidden="true">
              {nodes.slice(1).map((to, index) => {
                const from = nodes[index];
                if (!from) return null;
                const d = segmentPath(from, to, geometry.horizontal);
                const progress = drawn(index);
                const width = ribbonWidth(geometry.width);
                const dash = { pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - progress, opacity: progress > 0 ? 1 : 0 };
                return (
                  <g key={index}>
                    <path d={d} className="stroke-background/45" strokeWidth={2} strokeDasharray="1 7" strokeLinecap="round" />
                    <path d={d} className="stroke-background" strokeWidth={width + 6} {...dash} />
                    <path d={d} data-segment={index} data-drawn={progress.toFixed(3)} className={RIBBON[index % RIBBON.length]} strokeWidth={width} {...dash} />
                  </g>
                );
              })}
            </svg>
          )}
          {events.map((event, index) => {
            const outcome = "outcome" in event ? event.outcome : null;
            const visible = shown(index);
            return (
              <li key={event.date} className="caminho-justica-item" data-side={index % 2 === 0 ? "a" : "b"} style={{ "--col": index + 1 } as CSSProperties} data-shown={visible.toFixed(3)}>
                <span
                  ref={(node) => { markerRefs.current[index] = node; }}
                  className={`caminho-justica-marker relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-[3px] border-primary lg:h-[4.5rem] lg:w-[4.5rem] ${outcome ? "bg-primary text-primary-foreground ring-4 ring-background/60" : "bg-background text-primary"}`}
                  style={{ opacity: visible, transform: `scale(${0.6 + 0.4 * visible})` }}
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 48 48" className="h-9 w-9 lg:h-10 lg:w-10" fill="currentColor">{FIGURES[index]}</svg>
                  <span className="absolute -left-1 -top-1 flex h-5 w-5 items-center justify-center bg-foreground font-kicker text-xs font-bold text-background">{index + 1}</span>
                </span>
                <div className="caminho-justica-card" style={{ opacity: visible, transform: `translateY(${(1 - visible) * 14}px)` }}>
                  {outcome && <p className="mb-1.5 font-kicker text-[0.65rem] font-semibold uppercase text-primary">{outcome}</p>}
                  <p className="font-kicker text-base font-bold uppercase leading-tight text-primary sm:text-lg">{event.date}</p>
                  <h4 className="mt-1.5 font-display text-lg leading-snug text-foreground">{event.title}</h4>
                  <p className="mt-2 text-pretty font-sans text-[0.8125rem] leading-snug text-foreground/85 sm:text-sm">{event.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="caminho-justica-credit">{photoCredit(CASO_FUNDO.credit)}</p>
    </section>
  );
}
