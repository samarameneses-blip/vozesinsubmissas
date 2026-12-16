import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { photoCredit } from "@/lib/photo-credit";
import {
  DIMENSOES_INSTITUCIONAIS,
  INDICADORES_INSTITUCIONAIS,
  INSTITUCIONAL_MEDIA,
  RANKING_INSTITUCIONAL,
  SENTIMENTOS_INSTITUCIONAIS,
} from "@/data/violencia-institucional";

type RevealStyle = CSSProperties & { "--reveal": number };

function Reveal({ children, className = "", group }: { children: ReactNode; className?: string; group?: string }) {
  const { ref, progress } = useScrollReveal<HTMLDivElement>();
  return <div ref={ref} className={`institutional-reveal ${className}`} data-institutional-group={group} data-reveal-progress={progress.toFixed(3)} style={{ "--reveal": progress } as RevealStyle}>
    {children}
  </div>;
}

function Scene({ number, theme, children, sceneRef }: { number: 1 | 2; theme: string; children: ReactNode; sceneRef?: React.Ref<HTMLElement> }) {
  const titleId = `institutional-scene-${number}`;
  return <section ref={sceneRef} className={`institutional-scene institutional-scene-${number}`} data-institutional-scene={number} aria-labelledby={titleId}>
    <div className="institutional-layout">
      <header className="institutional-sidebar">
        <div className="institutional-sidebar-content">
          <p className="institutional-brand">Vozes<br />{" "}Insubmissas</p>
          {number === 1 && <p className="institutional-source">Fonte: Cartilha da Aliança Pelas Mulheres</p>}
          <h3 id={titleId} className="institutional-label">{theme}</h3>
        </div>
      </header>
      <div className="institutional-narrative">{children}</div>
    </div>
  </section>;
}

/** Scroll-linked crossfade between the two scene photos (0 = first, 1 = second). */
function useCrossfade() {
  const ref = useRef<HTMLElement>(null);
  const [t, setT] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const vh = window.innerHeight;
        const top = el.getBoundingClientRect().top;
        setT(Math.min(1, Math.max(0, (vh * 1.1 - top) / (vh * 0.9))));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return { ref, t };
}

export function ViolenciaInstitucional() {
  const { ref, t } = useCrossfade();
  const m1 = INSTITUCIONAL_MEDIA.mulheres;
  const m2 = INSTITUCIONAL_MEDIA.brasilia;
  return <aside className="institutional-story my-12" aria-label="Violência psicológica institucional — infográfico" data-institutional-story data-crossfade={t.toFixed(3)}>
    <div className="institutional-background" aria-hidden="true">
      <img className="institutional-photo-2" src={m2.src} width={m2.width} height={m2.height} alt="" loading="lazy" decoding="async" style={{ opacity: t }} />
      <img className="institutional-photo-1" src={m1.src} width={m1.width} height={m1.height} alt="" decoding="async" style={{ opacity: 1 - t, filter: `brightness(${1 - t * 0.45})` }} />
      <div className="institutional-scrim institutional-scrim-1" style={{ opacity: 1 - t }} />
      <div className="institutional-scrim institutional-scrim-2" style={{ opacity: t }} />
      <div className="institutional-grain" />
      {m1.credit && <p className="institutional-credit" style={{ opacity: 1 - t }}>{photoCredit(m1.credit)}</p>}
    </div>
    <div className="institutional-scenes">
    <Scene number={1} theme="Como a violência psicológica institucional se manifesta?">
      <div className="institutional-group institutional-quantitative">
        <Reveal group="1A">
          <div className="institutional-stat">
            <strong className="institutional-number">{INDICADORES_INSTITUCIONAIS.percentualVitimas.toLocaleString("pt-BR")}<span>%</span></strong>
            <p>23 de 29 mulheres responderam que já foram vítimas de violência psicológica provocada pelo Estado.</p>
          </div>
          <div className="institutional-stat institutional-stat-secondary">
            <strong className="institutional-number">{INDICADORES_INSTITUCIONAIS.percentualConhecemVitimas}<span>%</span></strong>
            <p>Conhecem familiares ou amigas que sofreram violência psicológica institucional, segundo a cartilha.</p>
          </div>
          <p className="institutional-note">Recorte das participantes da cartilha da Aliança Pelas Mulheres, não da população brasileira.</p>
        </Reveal>
      </div>
      <div className="institutional-group institutional-dimensions" data-institutional-group="1B">
        <Reveal>
          <h4 className="institutional-dimensions-title">Formas de violência psicológica institucional</h4>
        </Reveal>
        <ol className="institutional-dimension-list">
          {DIMENSOES_INSTITUCIONAIS.map((item, index) => <li key={item.titulo}>
            <Reveal className="institutional-dimension">
              <span className="institutional-item-number" aria-hidden="true">{index + 1}</span>
              <div className="min-w-0">
                <h4>{item.titulo}</h4>
                <p><span className="institutional-detail-label">Como se manifesta</span>{item.manifestacao}</p>
                <p><span className="institutional-detail-label">{index === 2 ? "Categoria" : "Categorias"}</span>{item.categorias}</p>
                <p><span className="institutional-detail-label">Elementos</span>{item.elementos}</p>
              </div>
            </Reveal>
          </li>)}
        </ol>
      </div>
    </Scene>
    <Scene number={2} sceneRef={ref} theme="Como essas mulheres se sentem?">
      <div className="institutional-group institutional-ranking">
        <Reveal group="2A">
          <div className="institutional-ranking-heading">
            <h4>As 4 palavras mais utilizadas pelas participantes para definir violência psicológica institucional</h4>
            <img src={INSTITUCIONAL_MEDIA.punho.src} alt="" aria-hidden="true" className="institutional-fist" width={454} height={711} loading="lazy" />
          </div>
          <ol>
            {RANKING_INSTITUCIONAL.map((word, index) => <li key={word}>
              <span className="institutional-item-number" aria-hidden="true">{index + 1}</span>
              <span>{word}</span>
            </li>)}
          </ol>
        </Reveal>
      </div>
      <div className="institutional-group institutional-feelings">
        <Reveal group="2B">
          <h4>Principais sentimentos expressados pelas participantes diante de um Estado que comete violência psicológica institucional</h4>
          <ul className="institutional-word-cloud" aria-label="Sentimentos expressados pelas mulheres">
            {SENTIMENTOS_INSTITUCIONAIS.map((word, index) => <li key={word} className={`institutional-word institutional-word-${index + 1}`}>{word}</li>)}
          </ul>
          <img src={INSTITUCIONAL_MEDIA.megafone.src} alt="" aria-hidden="true" className="institutional-megaphone" width={519} height={467} loading="lazy" />
        </Reveal>
      </div>
    </Scene>
    </div>
  </aside>;
}