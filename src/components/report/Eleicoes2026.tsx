import { useState } from "react";
import { Check, Minus, X } from "lucide-react";
import { CANDIDATOS, TEMAS_ELEICOES } from "@/data/reportagem";
import { cn } from "@/lib/utils";

const ICONES = {
  favorável: Check,
  contrário: X,
  parcial: Minus,
} as const;

export function Eleicoes2026() {
  const [tema, setTema] = useState(TEMAS_ELEICOES[0]!.id);
  const [eixo, setEixo] = useState<string>("Todos");

  const eixos = ["Todos", "Reforma", "Prevenção", "Endurecimento"];
  const lista = CANDIDATOS.filter((c) => eixo === "Todos" || c.eixo === eixo);

  return (
    <section id="eleicoes" className="bg-background px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="kicker">Eleições 2026</p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
          O que os candidatos propõem
        </h2>
        <p className="mt-4 max-w-2xl font-serif text-lg leading-relaxed text-ink-soft">
          Compare as propostas para segurança pública, controle da atividade policial e amparo a
          familiares de vítimas. Escolha um tema e filtre por linha política.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {TEMAS_ELEICOES.map((t) => (
            <button
              key={t.id}
              onClick={() => setTema(t.id)}
              className={cn(
                "border px-4 py-2 font-kicker text-[11px] uppercase tracking-[0.18em] transition-colors",
                tema === t.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary hover:text-primary",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="font-kicker text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            Linha política
          </span>
          {eixos.map((e) => (
            <button
              key={e}
              onClick={() => setEixo(e)}
              className={cn(
                "border-b-2 px-1 pb-0.5 font-sans text-sm transition-colors",
                eixo === e ? "border-primary text-foreground" : "border-transparent text-muted-foreground",
              )}
            >
              {e}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-px bg-border sm:grid-cols-2">
          {lista.map((c) => {
            const p = c.propostas[tema]!;
            const Icone = ICONES[p.posicao];
            return (
              <article key={c.id} className="bg-card p-7">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-2xl font-bold">{c.nome}</h3>
                    <p className="font-sans text-sm text-muted-foreground">{c.legenda}</p>
                  </div>
                  <span className="shrink-0 border border-border px-2 py-1 font-kicker text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    {c.eixo}
                  </span>
                </div>

                <p className="mt-4 font-serif text-[1.0625rem] leading-relaxed text-ink-soft">{c.resumo}</p>

                <div className="mt-6 grid grid-cols-[auto_minmax(0,1fr)] gap-4 border-t border-border pt-5">
                  <span
                    className={cn(
                      "grid h-9 w-9 shrink-0 place-items-center rounded-full",
                      p.posicao === "favorável" && "bg-primary text-primary-foreground",
                      p.posicao === "contrário" && "bg-ink text-background",
                      p.posicao === "parcial" && "bg-accent text-accent-foreground",
                    )}
                    aria-label={p.posicao}
                  >
                    <Icone className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-kicker text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                      {TEMAS_ELEICOES.find((t) => t.id === tema)?.label} · {p.posicao}
                    </p>
                    <p className="mt-1 font-serif text-[1.0625rem] leading-relaxed">{p.texto}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-5 font-sans text-xs text-muted-foreground">
          Propostas sistematizadas a partir de planos de governo, entrevistas e sabatinas públicas.
          Nomes de candidaturas são hipotéticos nesta versão e devem ser substituídos pelos registros
          oficiais quando divulgados.
        </p>
      </div>
    </section>
  );
}
