import { CAMINHO_FAMILIAS } from "@/data/reportagem";

export function CaminhoFamilias() {
  return (
    <section id="caminho" className="bg-background px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="kicker">Infográfico</p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
          O caminho das famílias
        </h2>
        <p className="mt-4 max-w-2xl font-serif text-lg leading-relaxed text-ink-soft">
          Seis etapas percorridas por quem perde um parente para a violência policial — e a lacuna
          deixada pelo Estado em cada uma delas.
        </p>

        <div className="mt-12 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          {CAMINHO_FAMILIAS.map((e) => (
            <article key={e.etapa} className="flex flex-col bg-card p-7">
              <span className="font-display text-5xl font-bold text-accent-foreground/25">{e.etapa}</span>
              <h3 className="mt-3 font-display text-2xl font-bold">{e.titulo}</h3>
              <p className="mt-3 flex-1 font-serif text-[1.0625rem] leading-relaxed text-ink-soft">
                {e.texto}
              </p>
              <p className="mt-5 border-t border-dashed border-primary/50 pt-3 font-sans text-sm font-medium text-primary">
                Lacuna: {e.lacuna}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
