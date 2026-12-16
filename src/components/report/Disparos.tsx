import { useEffect, useRef, useState } from "react";
import bala from "@/assets/infografico/bala-dourada.png.asset.json";
import { DISPAROS, TOTAL_DISPAROS, progressoDisparos } from "@/data/indicadores";

export function Disparos() {
  const section = useRef<HTMLElement>(null);
  const maximum = useRef(0);
  const [visible, setVisible] = useState<number | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      if (media.matches) { setVisible(TOTAL_DISPAROS); return; }
      const element = section.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const distance = element.offsetHeight - window.innerHeight;
      const next = progressoDisparos(distance > 0 ? -rect.top / distance : 1);
      maximum.current = Math.max(maximum.current, next);
      setVisible(maximum.current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    media.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      media.removeEventListener("change", update);
    };
  }, []);

  let offset = 0;
  return (
    <section ref={section} id="disparos" className="shot-story relative col-span-full my-10 bg-foreground text-background" aria-labelledby="disparos-title">
      <div className="shot-stage sticky top-14 flex min-h-[calc(100svh-3.5rem)] flex-col items-center justify-center overflow-hidden px-5 py-10 sm:px-8">
        <div className="shot-tracers pointer-events-none absolute inset-0" aria-hidden="true">
          {[{ step: 7, top: "24%" }, { step: 16, top: "47%" }, { step: 24, top: "78%" }].map(({ step, top }) => <img key={step} src={bala.url} alt="" className="shot-tracer" style={{ top }} data-passed={(visible ?? 27) >= step} loading="lazy" decoding="async" />)}
        </div>
        <p className="font-kicker text-xs uppercase text-background/60">Bauru · 17 de outubro de 2024</p>
        <h2 id="disparos-title" className="mt-3 font-display text-6xl sm:text-8xl">27 disparos.</h2>
        <p className="mt-5 max-w-xl text-center font-serif text-lg leading-relaxed text-background/80">Segundo o boletim de ocorrência, três policiais militares efetuaram 27 disparos de fuzil contra os dois jovens.</p>
        <div className="relative mt-10 grid w-full max-w-2xl grid-cols-[5fr_2fr_2fr] gap-4 sm:gap-8" aria-label="15 disparos do primeiro policial, 6 do segundo e 6 do terceiro">
          {DISPAROS.map((count, group) => {
            const start = offset;
            offset += count;
            return <div key={group} className="min-w-0 border-t border-background/30 pt-5">
              <div className={`shot-grid ${group === 0 ? "shot-grid-large" : "shot-grid-small"}`} aria-hidden="true">
                {Array.from({ length: count }, (_, i) => <span key={i} className={`shot-mark shot-group-${group}`} data-visible={visible === null || start + i < visible} />)}
              </div>
              <p className="mt-5 font-sans text-sm text-background/80"><strong className="block font-display text-3xl text-background">{count}</strong>{group + 1}º policial</p>
            </div>;
          })}
        </div>
        <p className="mt-9 font-sans text-xs text-background/60">Fonte: boletim de ocorrência, conforme a apuração da reportagem.</p>
      </div>
    </section>
  );
}