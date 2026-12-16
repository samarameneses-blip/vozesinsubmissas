import type { CSSProperties, ReactNode } from "react";
import { Camera, Clock3, History, TriangleAlert } from "lucide-react";
import { CAMERAS_BAURU } from "@/data/indicadores";
import { FUNCIONAMENTO_CAMERAS, IMPLANTACAO_CAMERAS, MONITORAMENTO_CAMERAS } from "@/data/cameras-presentation";
import { BAURU_PHOTOS } from "@/data/infografico-photos";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { photoCredit } from "@/lib/photo-credit";

type ScrollStyle = CSSProperties & { "--reveal": number };

function CameraDataBlock({ children, className = "" }: { children: ReactNode; className?: string }) {
  const { ref, progress } = useScrollReveal<HTMLDivElement>();
  return <div ref={ref} className={`camera-data-block ${className}`} data-camera-data-block data-reveal-progress={progress.toFixed(3)} style={{ "--reveal": progress } as ScrollStyle}>{children}</div>;
}

/** Decorative body cameras, not a quantity chart. */
function CameraIllustration() {
  return <div className="bauru-camera-art" aria-hidden="true">
    <Camera className="camera-device-icon" strokeWidth={1.3} />
    <span className="bauru-camera-lens" />
    <span className="bauru-camera-slot" />
  </div>;
}

export function InfograficoCameras() {
  const { ref: photoRef, progress: photoProgress } = useScrollReveal<HTMLElement>();
  const photo = BAURU_PHOTOS.cameras;

  return <figure className="bauru-infographic cameras-infographic my-16" aria-labelledby="cameras-infographic-title" data-cameras-infographic>
    <header className="bauru-header">
      <p className="font-kicker text-sm font-semibold uppercase">Bauru · Letalidade policial</p>
      <h3 id="cameras-infographic-title" className="mt-3 font-display text-3xl leading-tight sm:text-4xl">Câmeras corporais</h3>
    </header>
    <section className="bauru-block bauru-cameras" aria-label="Implantação em Bauru, monitoramento estadual e funcionamento das câmeras corporais">
      <CameraDataBlock>
        <div className="camera-deployment-layout">
          <div>
            <h4 className="font-kicker text-xl font-semibold uppercase">Implantação no {IMPLANTACAO_CAMERAS.batalhao}</h4>
            <div className="camera-deployment-total">
              <p className="camera-stat-number">{IMPLANTACAO_CAMERAS.recebidas}<span className="camera-stat-unit">câmeras</span></p>
              <div className="camera-illustrations" aria-hidden="true">{Array.from({ length: 5 }, (_, index) => <CameraIllustration key={index} />)}</div>
            </div>
            <p className="mt-3 font-sans text-sm leading-relaxed">Recebidas pelo batalhão em <time dateTime={IMPLANTACAO_CAMERAS.recebidasEm}>janeiro de 2026</time>.</p>
          </div>
          <ol className="bauru-camera-timeline font-sans">
            <li><time dateTime={CAMERAS_BAURU.inicio} className="font-semibold uppercase">Janeiro de 2026</time><p className="mt-2 text-sm leading-relaxed">Início da utilização de câmeras corporais no 13º BAEP.</p></li>
            <li><time dateTime={CAMERAS_BAURU.periodoAte} className="font-semibold uppercase">Até 15 de dezembro de 2026</time><p className="mt-2 text-sm leading-relaxed"><strong className="font-display text-3xl">{CAMERAS_BAURU.mortes}</strong> mortes decorrentes de intervenção policial registradas em Bauru.</p></li>
          </ol>
        </div>
        <p className="bauru-method-note mt-8 font-sans text-sm leading-relaxed"><strong>Dados parciais de 2026, até 15 de dezembro.</strong> Os dados disponíveis não comprovam uma relação causal entre a implantação das câmeras corporais e a redução das mortes.</p>
      </CameraDataBlock>
      <CameraDataBlock className="camera-statewide">
        <h4 className="font-kicker text-xl font-semibold uppercase">Monitoramento · {MONITORAMENTO_CAMERAS.abrangencia}</h4>
        <p className="mt-2 font-sans text-sm leading-relaxed"><time dateTime={MONITORAMENTO_CAMERAS.periodoDe}>Agosto de 2025</time> a <time dateTime={MONITORAMENTO_CAMERAS.periodoAte}>junho de 2026</time> · Dados estaduais, não especificamente do 13º BAEP.</p>
        <div className="camera-monitoring-layout">
          <div>
            <p className="camera-stat-number">{MONITORAMENTO_CAMERAS.videosRevisadosPercentual.toFixed(2).replace(".", ",")}<span className="camera-percent-sign">%</span></p>
            <div className="camera-review-meter" role="meter" aria-label="Média estadual de vídeos revisados" aria-valuemin={0} aria-valuemax={100} aria-valuenow={MONITORAMENTO_CAMERAS.videosRevisadosPercentual} aria-valuetext="96,67%" style={{ "--review-fraction": MONITORAMENTO_CAMERAS.videosRevisadosPercentual / 100 } as CSSProperties}>
              <span className="camera-review-fill" />
            </div>
            <p className="mt-4 font-sans text-sm leading-relaxed">Média de vídeos revisados pelos superiores competentes nos batalhões.</p>
          </div>
          <div className="camera-noncompliance">
            <h5 className="flex items-center gap-2 font-sans text-sm font-semibold"><TriangleAlert className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />Possíveis não conformidades</h5>
            <p className="camera-stat-number">{MONITORAMENTO_CAMERAS.possiveisNaoConformidadesPercentual.toFixed(2).replace(".", ",")}<span className="camera-percent-sign">%</span></p>
            <p className="mt-4 font-sans text-sm leading-relaxed">Média de vídeos revisados nos quais foram identificadas possíveis não conformidades.</p>
            <p className="mt-3 font-sans text-xs leading-relaxed text-muted-foreground">Possíveis não conformidades não representam infrações comprovadas.</p>
          </div>
        </div>
      </CameraDataBlock>
      <CameraDataBlock className="camera-operation">
        <h4 className="font-kicker text-xl font-semibold uppercase">Funcionamento das câmeras</h4>
        <div className="camera-operation-layout">
          <div className="camera-time-item">
            <History className="camera-time-icon" strokeWidth={1.5} aria-hidden="true" />
            <div><p className="camera-stat-number">{FUNCIONAMENTO_CAMERAS.recuperacaoAnteriorSegundos}<span className="camera-stat-unit">segundos</span></p><p className="mt-4 font-sans text-sm leading-relaxed">Recuperação das imagens dos 90 segundos anteriores à ativação da câmera.</p></div>
          </div>
          <div className="camera-time-item">
            <Clock3 className="camera-time-icon" strokeWidth={1.5} aria-hidden="true" />
            <div><p className="camera-time-limit font-sans text-sm">Em até</p><p className="camera-stat-number">{FUNCIONAMENTO_CAMERAS.reativacaoAutomaticaAteSegundos}<span className="camera-stat-unit">segundos</span></p><p className="mt-4 font-sans text-sm leading-relaxed">Caso a gravação seja interrompida, o sistema prevê a reativação automática em até 60 segundos.</p></div>
          </div>
        </div>
      </CameraDataBlock>
      <p className="bauru-source font-sans text-xs leading-relaxed"><span className="block">Fonte: Secretaria da Segurança Pública do Estado de São Paulo.</span><span className="block">Levantamento da reportagem.</span></p>
      <figure ref={photoRef} className="bauru-photo bauru-block-photo" data-infographic-photo data-reveal-progress={photoProgress.toFixed(3)} style={{ "--reveal": photoProgress } as ScrollStyle}>
        <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" className="block h-auto w-full" />
        <figcaption className="bauru-photo-credit font-sans text-xs leading-relaxed">{photoCredit(photo.credit)}</figcaption>
      </figure>
    </section>
  </figure>;
}