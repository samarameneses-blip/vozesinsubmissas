import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import fotoAto from "@/assets/vozes-matheus-faustino.png.asset.json";
import silhuetas from "@/assets/mulheres-silhuetas.png.asset.json";
import { photoCredit } from "@/lib/photo-credit";

type Momento = {
  small?: string;
  big: string;
  after?: string;
  illustration?: boolean;
};

const MOMENTOS: Momento[] = [
  {
    small:
      "Em 2025, o Brasil registrou uma média de 18 mortes por dia em decorrência de intervenções policiais.",
    big: "6.602 mortes no total.",
  },
  {
    small: "97% das pessoas mortas em intervenções policiais eram homens.",
    big: "46% tinham entre 20 e 29 anos.",
  },
  {
    small: "A letalidade policial entre pessoas negras é",
    big: "3,5 vezes maior",
    after: "do que entre pessoas brancas.",
  },
  {
    small: "Por trás dessas mortes, existem famílias atravessadas pela perda.",
    big: "Entre elas, muitas mulheres e mães",
    after: "que precisam aprender a sobreviver à ausência.",
  },
  {
    big: "Mulheres, em sua maioria negras, pobres e periféricas",
    illustration: true,
    after:
      "cujas histórias também são atravessadas pela violência que marca seus territórios.",
  },
  {
    small: "Além de buscar justiça, elas lutam para",
    big: "manter viva a memória",
    after: "de seus entes queridos.",
  },
  {
    small:
      "Elas lutam por respostas, por mudanças e por uma segurança pública que proteja, em vez de matar.",
    big: "Mas, afinal, quem cuida de quem sobrevive à violência do Estado?",
  },
];

const TOTAL_TELAS = MOMENTOS.length + 1; // + tela do título

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const suave = (v: number) => v * v * (3 - 2 * v);

/** Camadas de fundo: cinza-chumbo texturizado + papel vermelho rasgado sobreposto. */
function CamadasFundo() {
  return (
    <>
      <div className="abertura-fundo-textura absolute inset-0" aria-hidden="true" />
      {/* Borda fibrosa do papel rasgado (um pouco maior que a camada vermelha) */}
      <div className="abertura-papel-borda absolute inset-0" aria-hidden="true" />
      {/* Papel vermelho com bordas orgânicas irregulares */}
      <div className="abertura-papel absolute inset-0" aria-hidden="true"><div className="abertura-desgaste absolute inset-0" /></div>
      {/* Grão de impressão com movimento discreto e contínuo */}
      <div className="abertura-grao" aria-hidden="true" />
    </>
  );
}

/** Borda rasgada escura que costura a fotografia ao fundo da abertura. */
function BordaRasgada({ invertida = false }: { invertida?: boolean }) {
  return (
    <svg
      viewBox="0 0 1920 70"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 h-8 w-full sm:h-12 ${
        invertida ? "bottom-0 rotate-180" : "top-0"
      }`}
    >
      <path
        d="M0,0 L1920,0 L1920,22 L1872,34 L1810,18 L1748,40 L1690,24 L1624,44 L1560,20 L1496,38 L1430,16 L1368,42 L1304,26 L1240,46 L1176,22 L1110,36 L1048,18 L984,44 L920,24 L856,40 L792,16 L728,38 L664,22 L600,44 L536,26 L472,40 L408,18 L344,36 L280,24 L216,42 L152,20 L88,34 L40,22 L0,30 Z"
        fill="var(--abertura-fundo)"
      />
    </svg>
  );
}

const CLASSE_APOIO =
  "font-display text-lg leading-relaxed font-normal text-primary-foreground/90 sm:text-2xl";
const CLASSE_DESTAQUE =
  "font-display text-4xl leading-[1.05] font-bold text-primary-foreground sm:text-6xl lg:text-7xl";

type Parte = { texto: string; destaque: boolean };

function partesDe(momento: Momento): Parte[] {
  return [
    momento.small ? { texto: momento.small, destaque: false } : null,
    { texto: momento.big, destaque: true },
    momento.after ? { texto: momento.after, destaque: false } : null,
  ].filter((p): p is Parte => p !== null);
}

/** Versão estática (movimento reduzido): hierarquia tipográfica sem animação. */
function TextoMomento({ momento }: { momento: Momento }) {
  return (
    <div className={`mx-auto flex max-w-5xl flex-col items-center gap-6 px-8 text-center sm:gap-8 ${momento.illustration ? "abertura-mulheres" : ""}`}>
      {partesDe(momento).map((p, j) => (
        <p key={j} className={p.destaque ? CLASSE_DESTAQUE : CLASSE_APOIO}>
          {p.texto}
        </p>
      ))}
      {momento.illustration && (
        <div className="abertura-ilustracao-env">
          <img src={silhuetas.url} alt="Ilustração de três mulheres em perfis sobrepostos, nas cores cinza-escuro, vermelho e rosa" className="abertura-ilustracao" loading="lazy" decoding="async" />
        </div>
      )}
    </div>
  );
}

/**
 * Tela animada: cada parte apaga-se e revela-se em tempos ligeiramente
 * diferentes, criando uma transição orgânica entre uma informação e outra.
 */
function TelaMomento({
  momento,
  local,
  primeira,
}: {
  momento: Momento;
  local: number;
  primeira: boolean;
}) {
  return (
    <div className={`mx-auto flex max-w-5xl flex-col items-center gap-6 px-8 text-center sm:gap-8 ${momento.illustration ? "abertura-mulheres" : ""}`}>
      {partesDe(momento).map((p, j) => {
        const entrada = primeira ? 1 : suave(clamp01((local - j * 0.04) / 0.2));
        const saida = 1 - suave(clamp01((local - 0.7 - j * 0.035) / 0.2));
        const opacidade = entrada * saida;
        const deslocamento = (1 - entrada) * 40 - (1 - saida) * 40;
        const escala = 0.97 + entrada * 0.03;
        return (
          <p
            key={j}
            className={p.destaque ? CLASSE_DESTAQUE : CLASSE_APOIO}
            style={{
              opacity: opacidade,
              transform: `translateY(${deslocamento}px) scale(${escala})`,
              visibility: opacidade > 0.01 ? "visible" : "hidden",
            }}
          >
            {p.texto}
          </p>
        );
      })}
      {momento.illustration && (() => {
        const entrada = suave(clamp01((local - 0.1) / 0.26));
        const saida = 1 - suave(clamp01((local - 0.79) / 0.18));
        return (
          <div className="abertura-ilustracao-env">
            <img src={silhuetas.url} alt="Ilustração de três mulheres em perfis sobrepostos, nas cores cinza-escuro, vermelho e rosa" className="abertura-ilustracao" loading="lazy" decoding="async" style={{ opacity: entrada * saida, transform: `translateY(${(1 - entrada) * 26}px)` }} />
          </div>
        );
      })()}
    </div>
  );
}

/**
 * Tela final: fotografia real do ato, preservada sem alterações, com
 * revelação gradual, zoom de aproximação sutil e parallax leve.
 * O título ocupa a área do céu, sem cobrir os rostos do grupo.
 */
function TelaTitulo({ local = 1 }: { local?: number }) {
  const zoom = 0.98 + local * 0.02;
  const veu = 0.18 - local * 0.1;
  return (
    <figure className="abertura-foto absolute inset-0 overflow-hidden bg-abertura-fundo">
      <img
        src={fotoAto.url}
        alt="Familiares e apoiadores reunidos em ato por justiça, com fotografias das vítimas e uma faixa por todas as vítimas do sistema. Fotografia de Matheus Faustino."
        className="abertura-foto-imagem absolute inset-0 h-full w-full object-contain"
        fetchPriority="high"
        style={{ transform: `scale(${zoom})` }}
      />
      {/* Véu vermelho que se dissipa aos poucos, mantendo a foto fiel e reconhecível */}
      <div
        className="absolute inset-0 bg-abertura mix-blend-multiply"
        style={{ opacity: veu }}
        aria-hidden="true"
      />
      {/* Sombra suave no topo para dar leitura ao título sobre o céu */}
      <div
        className="abertura-titulo-sombra absolute inset-x-0 top-0 h-2/5"
        aria-hidden="true"
      />
      <div className="abertura-grao opacity-[0.06]" aria-hidden="true" />
      <BordaRasgada />
      <BordaRasgada invertida />
      <div className="abertura-titulo absolute left-6 top-20 right-6 text-left sm:left-14 sm:top-24">
        <h1 className="font-display text-primary-foreground">
          <span className="block text-2xl leading-tight sm:text-4xl">Vozes</span>
          <span className="mt-1 block text-4xl leading-tight sm:text-6xl lg:text-7xl">Insubmissas</span>
        </h1>
      </div>
      <figcaption className="absolute bottom-5 right-5 bg-abertura-fundo/70 px-2 py-1 font-sans text-xs text-primary-foreground sm:right-10">{photoCredit("Matheus Faustino")}</figcaption>
    </figure>
  );
}

/** Versão estática para quem prefere movimento reduzido: telas empilhadas, sem animação. */
function AberturaEstatica() {
  return (
    <header id="abertura" className="relative overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <CamadasFundo />
      </div>
      {MOMENTOS.map((m, i) => (
        <div
          key={i}
          className="relative flex min-h-svh items-center justify-center py-20"
        >
          <TextoMomento momento={m} />
        </div>
      ))}
      <div className="relative min-h-svh">
        <TelaTitulo />
      </div>
    </header>
  );
}

export function AberturaCinematografica() {
  const trilhaRef = useRef<HTMLDivElement>(null);
  const [progresso, setProgresso] = useState(0);
  const [movimentoReduzido, setMovimentoReduzido] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const atualizaMq = () => setMovimentoReduzido(mq.matches);
    atualizaMq();
    mq.addEventListener("change", atualizaMq);

    let raf = 0;
    const aoRolar = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const trilha = trilhaRef.current;
        if (!trilha) return;
        const rect = trilha.getBoundingClientRect();
        const total = rect.height - window.innerHeight;
        setProgresso(total > 0 ? clamp01(-rect.top / total) : 0);
      });
    };
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("resize", aoRolar);
    return () => {
      mq.removeEventListener("change", atualizaMq);
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("resize", aoRolar);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (movimentoReduzido) return <AberturaEstatica />;

  const etapa = Math.min(TOTAL_TELAS - 1, Math.floor(progresso * TOTAL_TELAS));
  const local = clamp01(progresso * TOTAL_TELAS - etapa);
  const indicadorOpacidade = 1 - suave(clamp01(progresso / 0.04));

  return (
    <header id="abertura" ref={trilhaRef} style={{ height: `${TOTAL_TELAS * 100}svh` }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <CamadasFundo />

        {etapa < MOMENTOS.length && (() => {
          const momento = MOMENTOS[etapa];
          if (!momento) return null;
          return (
            <div
              key={etapa}
              data-opening-step={etapa}
              className="absolute inset-0 flex items-center justify-center py-16"
            >
              <TelaMomento momento={momento} local={local} primeira={etapa === 0} />
            </div>
          );
        })()}

        {/* Tela final: fotografia real do ato + título */}
        {etapa === MOMENTOS.length && (() => {
          const entrada = suave(clamp01(local / 0.35));
          return (
            <div
              className="absolute inset-0"
              style={{
                opacity: entrada,
                visibility: entrada > 0.01 ? "visible" : "hidden",
              }}
            >
              <TelaTitulo local={local} />
            </div>
          );
        })()}

        {/* Indicador de rolagem */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex flex-col items-center gap-1"
          style={{ opacity: indicadorOpacidade }}
          aria-hidden="true"
        >
          <p className="font-display text-base font-bold text-primary-foreground">
            Role para ler
          </p>
          <ChevronDown className="abertura-seta h-6 w-6 text-primary-foreground" strokeWidth={2.5} />
        </div>
      </div>
    </header>
  );
}
