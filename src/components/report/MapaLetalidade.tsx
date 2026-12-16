import { useState } from "react";
import { REGIOES } from "@/data/reportagem";
import { cn } from "@/lib/utils";

const SP_PATH =
  "M6,44 L10,30 L18,22 L28,18 L40,14 L52,12 L62,14 L70,10 L78,14 L86,20 L94,30 L96,42 L92,52 L86,58 L82,66 L74,74 L66,82 L56,86 L46,84 L38,78 L30,74 L22,68 L14,60 L8,52 Z";

export function MapaLetalidade() {
  const [sel, setSel] = useState("bauru");
  const regiao = REGIOES.find((r) => r.id === sel) ?? REGIOES[0]!;

  return (
    <section id="mapa" className="bg-background px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="kicker">Mapa interativo</p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
          A letalidade policial no estado de São Paulo
        </h2>
        <p className="mt-4 max-w-2xl font-serif text-lg leading-relaxed text-ink-soft">
          Toque em uma região para ver mortes registradas, taxa por 100 mil habitantes e contexto
          local. Bauru e o Centro-Oeste Paulista aparecem em destaque.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_1fr]">
          <div className="border border-border bg-card p-4 shadow-[var(--shadow-card)]">
            <svg viewBox="0 0 100 100" className="h-auto w-full" role="img" aria-label="Mapa esquemático do estado de São Paulo">
              <path d={SP_PATH} className="fill-muted stroke-border" strokeWidth={0.6} />
              {REGIOES.map((r) => {
                const ativo = r.id === sel;
                const raio = 2.2 + r.taxa * 0.55;
                return (
                  <g key={r.id} onClick={() => setSel(r.id)} className="cursor-pointer">
                    <circle
                      cx={r.x}
                      cy={r.y}
                      r={raio + (ativo ? 3 : 0)}
                      className={cn(
                        "transition-all",
                        ativo ? "fill-primary/25" : "fill-transparent",
                      )}
                    />
                    <circle
                      cx={r.x}
                      cy={r.y}
                      r={raio}
                      className={cn(
                        "transition-all",
                        r.destaque ? "fill-primary" : "fill-ink-soft/60",
                        ativo && "stroke-foreground",
                      )}
                      strokeWidth={ativo ? 0.8 : 0}
                    />
                    <text
                      x={r.x}
                      y={r.y - raio - 1.6}
                      textAnchor="middle"
                      className={cn(
                        "font-sans transition-colors",
                        ativo ? "fill-foreground" : "fill-muted-foreground",
                      )}
                      style={{ fontSize: "2.6px", letterSpacing: "0.04em" }}
                    >
                      {r.curto}
                    </text>
                  </g>
                );
              })}
            </svg>
            <p className="mt-2 font-sans text-xs text-muted-foreground">
              O tamanho do círculo representa a taxa de mortes por 100 mil habitantes. Mapa esquemático,
              sem precisão cartográfica.
            </p>
          </div>

          <aside className="flex flex-col justify-between border border-border bg-card p-6 shadow-[var(--shadow-card)]">
            <div>
              {regiao.destaque && <p className="kicker">Estudo de caso</p>}
              <h3 className="mt-2 font-display text-2xl font-bold">{regiao.nome}</h3>
              <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-border py-5">
                <div>
                  <dt className="font-kicker text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    Mortes / ano
                  </dt>
                  <dd className="font-display text-3xl font-bold text-primary">{regiao.mortes}</dd>
                </div>
                <div>
                  <dt className="font-kicker text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    Taxa /100 mil
                  </dt>
                  <dd className="font-display text-3xl font-bold">{regiao.taxa.toFixed(1)}</dd>
                </div>
                <div>
                  <dt className="font-kicker text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    População
                  </dt>
                  <dd className="mt-2 font-serif text-sm">{regiao.populacao}</dd>
                </div>
              </dl>
              <p className="mt-5 font-serif text-[1.0625rem] leading-relaxed text-ink-soft">
                {regiao.nota}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {REGIOES.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setSel(r.id)}
                  className={cn(
                    "border px-3 py-1.5 font-kicker text-[10px] uppercase tracking-[0.16em] transition-colors",
                    r.id === sel
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-muted-foreground hover:border-primary hover:text-primary",
                  )}
                >
                  {r.curto}
                </button>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
