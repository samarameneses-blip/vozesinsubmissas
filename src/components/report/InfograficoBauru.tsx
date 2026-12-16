import type { CSSProperties, ReactNode } from "react";
import homem from "@/assets/infografico/silhueta-homem.png.asset.json";
import mulher from "@/assets/infografico/silhueta-mulher.png.asset.json";
import { DADOS_BAURU, INICIO_REGISTROS_BAURU, PERFIL_BAURU, PERCENTUAL_HOMENS_BAURU, PERCENTUAL_NEGRAS_BAURU, TOTAL_BAURU, TOTAL_NEGRAS_BAURU } from "@/data/indicadores";
import { BAURU_PHOTOS, type InfographicPhoto } from "@/data/infografico-photos";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { photoCredit } from "@/lib/photo-credit";
import { Columns } from "./ColunasMortes";

type ScrollStyle = CSSProperties & { "--reveal": number };

function Count({ value, progress, decimals = 0 }: { value: number; progress: number; decimals?: number }) {
  const result = decimals ? value * progress : Math.round(value * progress);
  return <><span aria-hidden="true">{result.toLocaleString("pt-BR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</span><span className="sr-only">{value.toLocaleString("pt-BR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</span></>;
}

function Photo({ photo, className = "" }: { photo: InfographicPhoto; className?: string }) {
  const { ref, progress } = useScrollReveal<HTMLElement>();
  return <figure ref={ref} className={`bauru-photo ${className}`} data-infographic-photo data-reveal-progress={progress.toFixed(3)} style={{ "--reveal": progress } as ScrollStyle}>
    <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" className="block h-auto w-full" />
    <figcaption className="bauru-photo-credit font-sans text-xs leading-relaxed">{photoCredit(photo.credit)}</figcaption>
  </figure>;
}

function StoryBlock({ step, title, className = "", photo, children }: { step: number; title: string; className?: string; photo?: InfographicPhoto; children: (progress: number) => ReactNode }) {
  const { ref, progress } = useScrollReveal<HTMLElement>();
  return <section ref={ref} className={`bauru-block ${className}`} data-bauru-step={step} data-reveal-progress={progress.toFixed(3)} style={{ "--reveal": progress } as ScrollStyle} aria-labelledby={`bauru-step-${step}`}>
    <div className="bauru-thread" aria-hidden="true"><span className="bauru-thread-fill" /><span className="bauru-node">{String(step).padStart(2, "0")}</span></div>
    <div className="bauru-block-content">
      <h4 id={`bauru-step-${step}`} className="bauru-cut-heading">{title}</h4>
      {children(progress)}
    </div>
    {photo && <Photo photo={photo} className="bauru-block-photo" />}
  </section>;
}

export function InfograficoBauru() {
  return <figure className="bauru-infographic my-16" aria-labelledby="bauru-infographic-title" data-bauru-infographic>
    <header className="bauru-header">
      <p className="font-kicker text-sm font-semibold uppercase">Bauru · Letalidade policial</p>
      <h3 id="bauru-infographic-title" className="mt-3 font-display text-3xl leading-tight sm:text-4xl">O retrato da violência policial em Bauru</h3>
      <p className="mt-4 font-sans text-sm">Mortes decorrentes de intervenção policial</p>
    </header>

    <StoryBlock step={1} title="O ano mais letal" className="bauru-record">{(progress) => <>
      <div className="bauru-record-number mt-8 flex flex-wrap items-end gap-x-5 gap-y-2">
        <strong className="bauru-number bauru-number-largest"><Count value={14} progress={progress} /></strong>
        <p className="pb-3 font-sans text-2xl leading-tight">mortes<br /><strong className="font-display text-3xl">em 2024</strong></p>
      </div>
      <p className="mt-6 max-w-lg font-serif text-xl leading-relaxed">Foi o maior número de mortes decorrentes de intervenção policial em Bauru desde o início dos registros da Secretaria da Segurança Pública, em {INICIO_REGISTROS_BAURU}.</p>
      <div className="bauru-record-figures mt-8" aria-hidden="true">{Array.from({ length: 14 }, (_, index) => {
        const localProgress = Math.min(1, Math.max(0, progress * 1.6 - index / 14));
        return <img key={index} src={homem.url} alt="" width={48} height={129} style={{ opacity: localProgress, transform: `translateY(${(1 - localProgress) * 12}px)` }} />;
      })}</div>
    </>}</StoryBlock>

    <StoryBlock step={2} title="Três anos, 33 mortes" className="bauru-series">{(progress) => <>
      <div className="mt-7 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <strong className="bauru-number"><Count value={TOTAL_BAURU} progress={progress} /></strong>
        <p className="max-w-48 font-sans text-lg leading-snug">pessoas mortas<br />entre 2023 e 2025</p>
      </div>
      <div className="bauru-chart"><Columns items={DADOS_BAURU} max={14} highlight="2024" /></div>
    </>}</StoryBlock>

    <Photo photo={BAURU_PHOTOS.afterSeries} />

    <StoryBlock step={3} title="Quem eram as vítimas?" className="bauru-profile">{(progress) => <>
      <p className="bauru-number bauru-percent mt-8"><Count value={PERCENTUAL_HOMENS_BAURU} progress={progress} decimals={2} /><span className="bauru-percent-sign">%</span></p>
      <p className="mt-3 font-serif text-xl"><strong>{PERFIL_BAURU.homens} das {TOTAL_BAURU} vítimas</strong> eram homens.</p>
      <div className="bauru-human-grid mt-8" aria-hidden="true">{Array.from({ length: TOTAL_BAURU }, (_, index) => {
        const localProgress = Math.min(1, Math.max(0, progress * 2 - index / TOTAL_BAURU));
        return <img key={index} data-victim-gender={index < PERFIL_BAURU.homens ? "homem" : "mulher"} src={index < PERFIL_BAURU.homens ? homem.url : mulher.url} alt="" width={48} height={129} style={{ opacity: localProgress, transform: `translateY(${(1 - localProgress) * 12}px)` }} />;
      })}</div>
      <p className="mt-7 font-sans text-sm">Faixa etária das vítimas</p>
      <p className="mt-2 font-display text-3xl">Entre <strong className="text-primary">{PERFIL_BAURU.idadeMinima}</strong> e <strong className="text-primary">{PERFIL_BAURU.idadeMaxima}</strong> anos</p>
    </>}</StoryBlock>

    <StoryBlock step={4} title="O recorte racial" className="bauru-race">{(progress) => <>
      <p className="bauru-number bauru-percent mt-8"><Count value={PERCENTUAL_NEGRAS_BAURU} progress={progress} decimals={1} /><span className="bauru-percent-sign">%</span></p>
      <p className="mt-3 font-serif text-xl leading-relaxed"><strong>{TOTAL_NEGRAS_BAURU} das {TOTAL_BAURU} vítimas eram negras</strong>, considerando a soma de pretas e pardas, segundo a classificação do IBGE.</p>
      <div className="bauru-race-grid mt-8" aria-hidden="true">{(() => {
        let dotIndex = 0;
        return PERFIL_BAURU.raca.flatMap((grupo) => Array.from({ length: grupo.mortes }, (_, index) => {
          const localProgress = Math.min(1, Math.max(0, progress * 2 - dotIndex++ / TOTAL_BAURU));
          return <span key={`${grupo.categoria}-${index}`} className={`bauru-race-dot bauru-race-${grupo.categoria}`} data-race={grupo.categoria} style={{ opacity: localProgress, transform: `scale(${0.4 + localProgress * 0.6})` }} />;
        }));
      })()}</div>
      <dl className="mt-6 grid grid-cols-3 gap-2 font-sans">{PERFIL_BAURU.raca.map((grupo) => <div key={grupo.categoria} className="min-w-0">
        <dt className="flex items-center gap-2 text-sm"><span aria-hidden="true" className={`bauru-legend-dot bauru-race-${grupo.categoria}`} />{grupo.categoria}</dt>
        <dd className="mt-2 font-display text-3xl"><Count value={grupo.mortes} progress={progress} /></dd>
      </div>)}</dl>
    </>}</StoryBlock>

    <figcaption className="bauru-source font-sans text-xs leading-relaxed"><span className="block">Fonte: Secretaria da Segurança Pública do Estado de São Paulo.</span><span className="block">Levantamento da reportagem.</span></figcaption>
  </figure>;
}