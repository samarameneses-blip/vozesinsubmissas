import { useScrollReveal } from "@/hooks/use-scroll-reveal";

/** Shared original scroll-driven chart, also used inside the Bauru infographic. */
export function Columns({ items, max, highlight }: { items: readonly { ano: string; mortes: number }[]; max: number; highlight?: string }) {
  const { ref, progress } = useScrollReveal<HTMLDivElement>();
  return <div ref={ref} data-chart-progress={progress.toFixed(3)} className="mt-6 flex h-72 items-end gap-5 border-b border-border pb-8 sm:gap-10">{items.map((item) => <div key={item.ano} className="relative flex h-full min-w-0 flex-1 flex-col justify-end text-center" aria-label={`${item.ano}: ${item.mortes} mortes`}>
    <span aria-hidden="true" className="mb-2 font-display text-2xl font-bold text-primary">{Math.round(item.mortes * progress)}</span>
    <div data-chart-year={item.ano} className={`mx-auto w-full max-w-24 origin-bottom ${highlight === item.ano || !highlight ? "bg-primary" : "bg-clay/70"}`} style={{ height: `${item.mortes / max * 75 * progress}%` }} />
    <span className={`absolute inset-x-0 -bottom-6 font-sans text-sm ${highlight === item.ano ? "font-bold text-primary" : "text-ink-soft"}`}>{item.ano}</span>
  </div>)}</div>;
}