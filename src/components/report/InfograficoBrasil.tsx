import type { CSSProperties, ReactNode } from "react";
import homem from "@/assets/infografico/silhueta-homem.png.asset.json";
import respingo1 from "@/assets/infografico/respingo-1.png.asset.json";
import respingo2 from "@/assets/infografico/respingo-2.png.asset.json";
import respingo3 from "@/assets/infografico/respingo-3.png.asset.json";
import respingo4 from "@/assets/infografico/respingo-4.png.asset.json";
import { BRASIL_PHOTOS } from "@/data/infografico-photos";
import {
  BRANCOS_MDIP,
  FECHAMENTO_BRASIL,
  INTRO_RACIAL,
  MDIP_BRASIL,
  PARTICIPACAO_MVI,
  RECORTE_RACIAL,
} from "@/data/indicadores";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { photoCredit } from "@/lib/photo-credit";

type ScrollStyle = CSSProperties & { "--reveal": number };

function Count({ value, progress, decimals = 0 }: { value: number; progress: number; decimals?: number }) {
  const result = decimals ? value * progress : Math.round(value * progress);
  return (
    <>
      <span aria-hidden="true">{result.toLocaleString("pt-BR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</span>
      <span className="sr-only">{value.toLocaleString("pt-BR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</span>
    </>
  );
}

const RESPINGOS = [respingo1, respingo2, respingo3, respingo4];

function Drops() {
  return (
    <div className="br-drops" aria-hidden="true">
      {RESPINGOS.map((respingo, i) => (
        <img key={i} src={respingo.url} alt="" className={`br-drop br-drop-${i + 1}`} style={{ "--d": i } as CSSProperties} loading="lazy" decoding="async" />
      ))}
    </div>
  );
}

function Block({ step, className = "", children }: { step: number; className?: string; children: (progress: number) => ReactNode }) {
  const { ref, progress } = useScrollReveal<HTMLElement>();
  return (
    <section ref={ref} className={`br-block ${className}`} data-brasil-step={step} data-reveal-progress={progress.toFixed(3)} style={{ "--reveal": progress } as ScrollStyle}>
      <Drops />
      {children(progress)}
    </section>
  );
}

/** Etapa 2 — pictograma: seis figuras, uma em destaque, reveladas em sequência. */
function Pictograma({ progress }: { progress: number }) {
  return (
    <div className="br-figures" aria-hidden="true">
      {Array.from({ length: PARTICIPACAO_MVI.umaEm }, (_, index) => {
        const local = Math.min(1, Math.max(0, progress * 1.8 - index / PARTICIPACAO_MVI.umaEm));
        return (
          <img
            key={index}
            src={homem.url}
            alt=""
            width={48}
            height={129}
            data-highlighted={index === 0 ? "true" : undefined}
            style={{ opacity: local, transform: `translateY(${(1 - local) * 12}px)` }}
          />
        );
      })}
    </div>
  );
}

/** Etapa 3 — três barras na mesma escala, preenchidas da esquerda para a direita. */
function Barras({ progress }: { progress: number }) {
  return (
    <ul className="br-bars">
      {RECORTE_RACIAL.map((item, index) => {
        const local = Math.min(1, Math.max(0, progress * 1.75 - index * 0.28));
        return (
          <li key={item.categoria} className="br-bar" data-destaque={item.destaque ? "true" : undefined}>
            <p className="br-bar-label font-sans text-sm">
              <span>{item.categoria}</span>
              <strong className="br-bar-value">{item.percentual.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%</strong>
            </p>
            <div className="br-bar-track" aria-hidden="true">
              <span className="br-bar-fill" style={{ width: `${(item.percentual * local).toFixed(2)}%` }} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** Etapa 3 — comparação discreta entre negras e brancas nas MDIP. */
function Comparacao({ progress }: { progress: number }) {
  const locais = RECORTE_RACIAL.filter((item) => item.destaque).map((item) => item.percentual);
  const negras = locais[0] ?? 82;
  return (
    <div className="br-compare">
      <p className="br-compare-note font-sans text-sm">
        Nas mortes decorrentes de intervenção policial, pessoas brancas representam {BRANCOS_MDIP.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}% das vítimas.
      </p>
      <ul className="br-compare-list">
        {[
          { rotulo: "Pessoas negras", percentual: negras },
          { rotulo: "Pessoas brancas", percentual: BRANCOS_MDIP },
        ].map((item) => (
          <li key={item.rotulo} className="br-compare-row">
            <span className="br-compare-label font-sans text-sm">{item.rotulo}</span>
            <span className="br-compare-track" aria-hidden="true">
              <span className="br-compare-fill" style={{ width: `${(item.percentual * Math.min(1, progress * 1.4)).toFixed(2)}%` }} />
            </span>
            <strong className="br-compare-value font-sans text-sm">{item.percentual.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function InfograficoBrasil() {
  return (
    <figure className="br-infographic my-12" aria-labelledby="br-infographic-title" data-brasil-infographic>
      <img src={BRASIL_PHOTOS.fundo.src} alt="" aria-hidden="true" className="br-bg" loading="lazy" decoding="async" />
      <div className="br-overlay" aria-hidden="true" />

      <div className="br-content">
        <header className="br-header">
          <h3 id="br-infographic-title" className="font-display text-2xl leading-tight sm:text-3xl">
            A letalidade policial no Brasil · 2025
          </h3>
        </header>

        {/* Etapa 1 — a dimensão da letalidade policial */}
        <Block step={1} className="br-total">{(progress) => (
          <>
            <strong className="br-number br-number-largest"><Count value={MDIP_BRASIL.mortes} progress={progress} /></strong>
            <p className="br-legend font-serif text-lg leading-relaxed sm:text-xl">{MDIP_BRASIL.legenda}</p>
            <ul className="br-subindicators">
              <li>
                <strong className="br-subindicator-value font-display">{MDIP_BRASIL.taxaPor100Mil.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</strong>
                <span className="font-sans text-sm">MDIP por 100 mil habitantes</span>
              </li>
              <li>
                <strong className="br-subindicator-value font-display">+{MDIP_BRASIL.aumento.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%</strong>
                <span className="font-sans text-sm">em relação ao ano anterior</span>
              </li>
            </ul>
          </>
        )}</Block>

        {/* Etapa 2 — a participação nas mortes violentas intencionais */}
        <Block step={2} className="br-share">{(progress) => (
          <>
            <strong className="br-number br-number-big">
              <Count value={PARTICIPACAO_MVI.percentual} progress={progress} decimals={1} />%
            </strong>
            <p className="br-legend font-serif text-lg leading-relaxed sm:text-xl">{PARTICIPACAO_MVI.legenda}</p>
            <Pictograma progress={progress} />
            <p className="br-figure-note font-serif text-lg leading-relaxed sm:text-xl">{PARTICIPACAO_MVI.frase}</p>
          </>
        )}</Block>

        {/* Etapa 3 — o recorte racial das vítimas */}
        <Block step={3} className="br-race">{(progress) => (
          <>
            <p className="br-intro font-serif text-lg leading-relaxed sm:text-xl">{INTRO_RACIAL}</p>
            <Barras progress={progress} />
            <Comparacao progress={progress} />
          </>
        )}</Block>

        {/* Etapa 4 — fechamento */}
        <Block step={4} className="br-close">{() => (
          <p className="br-closing font-display">{FECHAMENTO_BRASIL}</p>
        )}</Block>

        <figcaption className="br-source font-sans text-xs leading-relaxed">
          Fonte: Anuário Brasileiro de Segurança Pública 2026.
        </figcaption>
      </div>

      <p className="br-credit font-sans">{photoCredit(BRASIL_PHOTOS.fundo.credit)}</p>
    </figure>
  );
}
