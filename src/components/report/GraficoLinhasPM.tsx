import { SERIE_PM_SP } from "@/data/indicadores";
import fotoPm from "@/assets/policiais-militares-sp.jpg.asset.json";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { photoCredit } from "@/lib/photo-credit";

const W = 1200;
const H = 520;
const PAD = { top: 40, right: 60, bottom: 44, left: 56 };
const MAX = 900;

const x = (i: number) => PAD.left + (i / (SERIE_PM_SP.length - 1)) * (W - PAD.left - PAD.right);
const y = (v: number) => PAD.top + (1 - v / MAX) * (H - PAD.top - PAD.bottom);

function pathFor(key: "servico" | "folga" | "total") {
  return SERIE_PM_SP.map((d, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(d[key]).toFixed(1)}`).join(" ");
}

const SERIES = [
  { key: "total" as const, nome: "Total de mortes", cor: "var(--pm-line-total)", labelDy: -12 },
  { key: "servico" as const, nome: "Em serviço", cor: "var(--pm-line-servico)", labelDy: 22 },
  { key: "folga" as const, nome: "De folga", cor: "var(--pm-line-folga)", labelDy: 20 },
];

export function GraficoLinhasPM() {
  const { ref, progress } = useScrollReveal<HTMLElement>();
  const reveal = (i: number) => Math.min(1, Math.max(0, progress * (SERIE_PM_SP.length + 1) - i));
  const revealX = PAD.left + progress * (W - PAD.left - PAD.right);

  return (
    <figure ref={ref} className="pm-chart pm-chart-full my-12" data-chart-progress={progress.toFixed(3)} aria-labelledby="pm-chart-title">
      <img src={fotoPm.url} alt="" aria-hidden="true" className="pm-chart-bg" loading="lazy" decoding="async" />
      <div className="pm-chart-overlay" aria-hidden="true" />

      <div className="pm-chart-content">
        <h3 id="pm-chart-title" className="font-display text-2xl leading-tight sm:text-3xl">
          Mortes provocadas por policiais militares · São Paulo
        </h3>

        <ul className="pm-chart-legend font-sans text-xs sm:text-sm" aria-label="Legenda do gráfico">
          {SERIES.map((s) => (
            <li key={s.key}>
              <span aria-hidden="true" className="pm-chart-swatch" style={{ background: s.cor }} />
              {s.nome}
            </li>
          ))}
        </ul>

        <div className="pm-chart-scroll">
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Gráfico de linhas com as mortes provocadas por policiais militares em São Paulo, de 2017 a 2025, separadas por em serviço, de folga e total.">
            {[0, 300, 600, 900].map((v) => (
              <g key={v}>
                <line x1={PAD.left} x2={W - PAD.right} y1={y(v)} y2={y(v)} className="pm-chart-grid" />
                <text x={PAD.left - 10} y={y(v) + 4} textAnchor="end" className="pm-chart-axis">{v}</text>
              </g>
            ))}
            {SERIE_PM_SP.map((d, i) => (
              <text key={d.ano} x={x(i)} y={H - 12} textAnchor="middle" className="pm-chart-axis">{d.ano}</text>
            ))}
            <defs>
              <clipPath id="pm-chart-reveal">
                <rect x={0} y={0} width={revealX} height={H} />
              </clipPath>
            </defs>
            <g clipPath="url(#pm-chart-reveal)">
              {SERIES.map((s) => (
                <path
                  key={s.key}
                  d={pathFor(s.key)}
                  fill="none"
                  stroke={s.cor}
                  strokeWidth={s.key === "servico" ? 3.5 : 2.5}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              ))}
            </g>
            {SERIES.map((s) =>
              SERIE_PM_SP.map((d, i) => {
                const p = reveal(i);
                return (
                  <g key={`${s.key}-${d.ano}`} style={{ opacity: p }}>
                    <circle cx={x(i)} cy={y(d[s.key])} r={4} fill={s.cor} stroke="var(--pm-dot-stroke)" strokeWidth={1.5} />
                    <text x={x(i)} y={y(d[s.key]) + s.labelDy} textAnchor="middle" className={`pm-chart-value pm-chart-value-${s.key}`}>
                      {d[s.key]}
                    </text>
                  </g>
                );
              }),
            )}
          </svg>
        </div>

        <figcaption className="pm-chart-source font-sans text-xs leading-relaxed">
          Fonte: Ministério Público de São Paulo (MPSP/GAESP), série histórica citada na reportagem.
        </figcaption>
      </div>

      <p className="pm-chart-credit font-sans">{photoCredit("Du Amorim/A2 Fotografia/Governo de SP")}</p>
    </figure>
  );
}
