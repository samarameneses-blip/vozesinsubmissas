import { useState } from "react";
import { MOSAICO } from "@/data/reportagem";
import { cn } from "@/lib/utils";

export function Mosaico() {
  const [ativo, setAtivo] = useState<number | null>(null);

  return (
    <section id="mosaico" className="border-y border-border bg-ink px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="font-kicker text-xs uppercase tracking-[0.22em] text-primary-foreground/60">
          Painel coletivo
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl leading-tight text-background sm:text-5xl">
          O que é segurança para você?
        </h2>
        <p className="mt-4 max-w-2xl font-serif text-lg leading-relaxed text-background/70">
          A pergunta foi feita a moradoras de sete bairros de Bauru. Nenhuma resposta citou mais
          policiamento.
        </p>

        <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {MOSAICO.map((m, i) => (
            <button
              key={i}
              onMouseEnter={() => setAtivo(i)}
              onMouseLeave={() => setAtivo(null)}
              onClick={() => setAtivo(ativo === i ? null : i)}
              className={cn(
                "mb-5 block w-full break-inside-avoid border p-6 text-left transition-colors",
                ativo === i
                  ? "border-primary bg-primary/10"
                  : "border-background/20 bg-background/[0.04]",
              )}
            >
              <p className="font-display text-xl italic leading-snug text-background">“{m.texto}”</p>
              <p className="mt-4 font-kicker text-[11px] uppercase tracking-[0.18em] text-primary-foreground/60">
                {m.autora} · {m.contexto}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
