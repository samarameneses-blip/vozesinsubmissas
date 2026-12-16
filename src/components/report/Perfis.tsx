import { useState } from "react";
import { PERFIS, type Perfil } from "@/data/reportagem";
import { cn } from "@/lib/utils";

function Card({ p }: { p: Perfil }) {
  const [aberto, setAberto] = useState(false);

  return (
    <article className="flex flex-col border border-border bg-card p-6 shadow-[var(--shadow-card)]">
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-primary/40 bg-accent font-display text-xl font-bold text-primary">
          {p.iniciais}
        </div>
        <div className="min-w-0">
          <h3 className="truncate font-display text-xl font-bold">{p.nome}</h3>
          <p className="mt-1 font-sans text-sm leading-snug text-muted-foreground">{p.papel}</p>
          <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-primary">{p.local}</p>
        </div>
      </div>

      <blockquote className="mt-5 border-l-2 border-primary pl-4 font-display text-lg italic leading-snug">
        “{p.citacao}”
      </blockquote>

      <p
        className={cn(
          "mt-4 font-serif text-[1.0625rem] leading-relaxed text-ink-soft",
          !aberto && "line-clamp-3",
        )}
      >
        {p.bio}
      </p>
      <button
        onClick={() => setAberto((v) => !v)}
        className="mt-2 self-start font-kicker text-[11px] uppercase tracking-[0.18em] text-primary underline underline-offset-4"
      >
        {aberto ? "Recolher" : "Ler perfil completo"}
      </button>
    </article>
  );
}

export function Perfis() {
  return (
    <section id="vozes" className="border-y border-border bg-secondary px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="kicker">As mulheres</p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
          Quem sustenta o enfrentamento
        </h2>
        <p className="mt-4 max-w-2xl font-serif text-lg leading-relaxed text-ink-soft">
          Quatro trajetórias que se cruzam em Bauru.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {PERFIS.map((p) => (
            <Card key={p.nome} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
