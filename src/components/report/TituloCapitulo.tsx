import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export function TituloCapitulo({ id, title, index }: { id: string; title: string; index: number }) {
  const { ref, progress } = useScrollReveal<HTMLDivElement>();
  return <div ref={ref} className="chapter-opening mx-auto mb-14 max-w-5xl text-center" style={{ opacity: 0.3 + progress * 0.7, transform: `translateY(${(1 - progress) * 18}px) scale(${0.98 + progress * 0.02})` }}>
    <p className="kicker mb-6">Capítulo {String(index + 1).padStart(2, "0")}</p>
    <h2 id={`${id}-title`} className="mx-auto max-w-4xl text-3xl leading-tight sm:text-5xl lg:text-6xl">{title}</h2>
    <div className="mx-auto mt-8 h-px w-20 bg-primary" aria-hidden="true" />
  </div>;
}