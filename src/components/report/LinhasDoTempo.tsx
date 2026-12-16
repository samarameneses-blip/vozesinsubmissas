import { useState } from "react";
import { LINHA_BAURU, LINHA_HISTORICA } from "@/data/reportagem";
import { cn } from "@/lib/utils";

type Aba = "historica" | "bauru";

export function LinhasDoTempo() {
  const [aba, setAba] = useState<Aba>("historica");
  const [aberto, setAberto] = useState<number | null>(0);

  const itens =
    aba === "historica"
      ? LINHA_HISTORICA.map((i) => ({ ...i, eixo: i.eixo as string | undefined }))
      : LINHA_BAURU.map((i) => ({ ...i, eixo: undefined as string | undefined }));

  return (
    <section id="linha-do-tempo" className="border-y border-border bg-secondary px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <p className="kicker">Linhas do tempo</p>
        <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
          Da lei ao caderno de uma mãe
        </h2>

        <div className="mt-8 flex flex-wrap gap-2">
          {[
            { id: "historica" as const, label: "Histórica e jurídica" },
            { id: "bauru" as const, label: "Bauru e Vozes das Periferias" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setAba(t.id);
                setAberto(0);
              }}
              className={cn(
                "border px-4 py-2 font-kicker text-[11px] uppercase tracking-[0.18em] transition-colors",
                aba === t.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary hover:text-primary",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <ol className="mt-10 border-l-2 border-border pl-6 sm:pl-8">
          {itens.map((item, i) => {
            const open = aberto === i;
            return (
              <li key={`${aba}-${item.ano}`} className="relative pb-8">
                <span
                  className={cn(
                    "absolute -left-[calc(1.5rem+7px)] top-2 h-3 w-3 rounded-full border-2 sm:-left-[calc(2rem+7px)]",
                    open ? "border-primary bg-primary" : "border-border bg-background",
                  )}
                />
                <button
                  onClick={() => setAberto(open ? null : i)}
                  className="grid w-full grid-cols-[auto_minmax(0,1fr)] items-baseline gap-4 text-left"
                >
                  <span className="shrink-0 font-display text-2xl font-bold text-primary tabular-nums">
                    {item.ano}
                  </span>
                  <span className="min-w-0 font-display text-xl font-bold">{item.titulo}</span>
                </button>
                {item.eixo && (
                  <span className="ml-[3.9rem] mt-1 inline-block border border-border px-2 py-0.5 font-kicker text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    {item.eixo}
                  </span>
                )}
                {open && (
                  <p className="mt-3 font-serif text-[1.0625rem] leading-relaxed text-ink-soft sm:ml-[3.9rem]">
                    {item.texto}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
