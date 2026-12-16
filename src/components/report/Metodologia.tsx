import linkedinIcon from "@/assets/linkedin-circular-azul.png.asset.json";
import retratoSamara from "@/assets/retrato-samara-meneses.jpg.asset.json";
import retratoLiliane from "@/assets/retrato-liliane-ito.jpg.asset.json";
import materia from "@/data/materia.json";
import { TextoMateria } from "./TextoMateria";

const AUTORA_BIO =
  "Samara Meneses foi criada na periferia da Zona Leste de São Paulo e tem interesse por temas relacionados à justiça social e às questões de gênero. Foi estagiária de jornalismo na Abraji (Associação Brasileira de Jornalismo Investigativo) entre 2024 e 2026. Participou da terceira edição do #Colabora com Inclusão e Diversidade 2026, promovida pelo #Colabora — Jornalismo Sustentável, na qual publicou sua primeira reportagem para o veículo, sobre o movimento Vozes das Periferias, de Bauru.";

const LINKEDIN = {
  autora: "https://www.linkedin.com/in/sammeneses/",
  orientadora: "https://www.linkedin.com/in/liliane-de-lucena-ito-a61159297/",
} as const;

function LinkedInLink({ href, nome }: { href: string; nome: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Perfil de ${nome} no LinkedIn`}
      title={`Perfil de ${nome} no LinkedIn`}
      className="ml-2 inline-flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full align-middle transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
    >
      <img src={linkedinIcon.url} alt="" width={32} height={32} className="h-8 w-8" decoding="async" />
    </a>
  );
}

function Retrato({ src, nome, focus }: { src: string; nome: string; focus?: string }) {
  return (
    <span className="relative mt-1 block h-16 w-16 shrink-0 overflow-hidden rounded-full border border-border sm:h-20 sm:w-20">
      <img
        src={src}
        alt={`Retrato de ${nome}`}
        width={400}
        height={400}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
        style={focus ? { transform: "scale(1.8)", transformOrigin: focus } : undefined}
      />
    </span>
  );
}

export function Metodologia() {
  return (
    <footer id="metodologia" className="bg-background px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <p className="kicker">Créditos</p>
        <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">Sobre a reportagem</h2>

        <div className="mt-6 space-y-5 font-serif text-[1.0625rem] leading-relaxed text-ink-soft">
          {materia.credits.filter((block) => block.id !== 47412).map((block) => (
            <div key={block.id} className="space-y-5">
              {block.id === 47640 ? (
                <div className="flex items-start gap-4 sm:gap-5">
                  <Retrato src={retratoLiliane.url} nome="Liliane de Lucena Ito" />
                  <p className="min-w-0">
                    <TextoMateria runs={block.runs} />
                    <LinkedInLink href={LINKEDIN.orientadora} nome="Liliane de Lucena Ito" />
                  </p>
                </div>
              ) : (
                <p>
                  <TextoMateria runs={block.runs} />
                </p>
              )}
              {block.id === 47431 && (
                <div className="flex items-start gap-4 sm:gap-5">
                  <Retrato src={retratoSamara.url} nome="Samara Meneses" focus="60% 12%" />
                  <p className="min-w-0">
                    {AUTORA_BIO}
                    <LinkedInLink href={LINKEDIN.autora} nome="Samara Meneses Brito" />
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <dl className="mt-10 grid gap-6 border-t border-border pt-8 font-sans text-sm sm:grid-cols-3">
          <div>
            <dt className="kicker">Reportagem e edição</dt>
            <dd className="mt-1 text-ink-soft">Samara Meneses Brito</dd>
          </div>
          <div>
            <dt className="kicker">Fontes de dados</dt>
            <dd className="mt-1 text-ink-soft">SSP-SP · MPSP · FBSP · IBGE · Agência Pública · APM</dd>
          </div>
          <div>
            <dt className="kicker">Publicação</dt>
            <dd className="mt-1 text-ink-soft">Trabalho de conclusão de curso · 2026</dd>
          </div>
        </dl>

        <p className="mt-10 border-t border-border pt-6 font-sans text-xs text-muted-foreground">
          Texto de Samara Meneses Brito.
        </p>
      </div>
    </footer>
  );
}
