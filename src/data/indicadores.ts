export const DISPAROS = [15, 6, 6] as const;
export const TOTAL_DISPAROS = DISPAROS.reduce((total, value) => total + value, 0);

export const SERIE_PM_SP = [
  { ano: "2017", servico: 653, folga: 217, total: 870 },
  { ano: "2018", servico: 663, folga: 175, total: 838 },
  { ano: "2019", servico: 720, folga: 121, total: 841 },
  { ano: "2020", servico: 669, folga: 126, total: 795 },
  { ano: "2021", servico: 437, folga: 120, total: 557 },
  { ano: "2022", servico: 262, folga: 134, total: 396 },
  { ano: "2023", servico: 357, folga: 106, total: 463 },
  { ano: "2024", servico: 653, folga: 127, total: 780 },
  { ano: "2025", servico: 672, folga: 104, total: 776 },
] as const;

export const DADOS_BAURU = [
  { ano: "2023", mortes: 8 },
  { ano: "2024", mortes: 14 },
  { ano: "2025", mortes: 11 },
] as const;

export const TOTAL_BAURU = DADOS_BAURU.reduce((total, item) => total + item.mortes, 0);

export const INICIO_REGISTROS_BAURU = 2013;
export const PERFIL_BAURU = {
  homens: 32,
  mulheres: 1,
  idadeMinima: 17,
  idadeMaxima: 49,
  raca: [
    { categoria: "pardas", mortes: 18 },
    { categoria: "pretas", mortes: 3 },
    { categoria: "brancas", mortes: 12 },
  ],
} as const;
export const TOTAL_NEGRAS_BAURU = PERFIL_BAURU.raca
  .filter((grupo) => grupo.categoria === "pardas" || grupo.categoria === "pretas")
  .reduce((total, grupo) => total + grupo.mortes, 0);
export const PERCENTUAL_HOMENS_BAURU = Number((PERFIL_BAURU.homens / TOTAL_BAURU * 100).toFixed(2));
export const PERCENTUAL_NEGRAS_BAURU = Number((TOTAL_NEGRAS_BAURU / TOTAL_BAURU * 100).toFixed(1));
export const CAMERAS_BAURU = { inicio: "2026-01", periodoAte: "2026-12-15", mortes: 3 } as const;

export const MDIP_BRASIL = {
  mortes: 6602,
  legenda: "Mortes decorrentes de intervenção policial (MDIP), em serviço ou fora de serviço, registradas em 2025.",
  taxaPor100Mil: 3.1,
  aumento: 5.4,
} as const;

export const PARTICIPACAO_MVI = {
  percentual: 16.2,
  legenda: "Das mortes violentas intencionais (MVI) registradas em 2025 foram decorrentes de intervenção policial.",
  umaEm: 6,
  frase: "Uma em cada seis mortes violentas intencionais no país foi de autoria de policiais civis e militares.",
} as const;

export const INTRO_RACIAL =
  "A população negra concentra a maior parcela das vítimas em todas as categorias de mortes violentas intencionais.";

export const RECORTE_RACIAL = [
  { categoria: "Mortes violentas intencionais (MVI)", percentual: 79.7, destaque: false },
  { categoria: "Homicídio doloso, com intenção de matar", percentual: 79.9, destaque: false },
  { categoria: "Mortes decorrentes de intervenção policial (MDIP)", percentual: 82, destaque: true },
] as const;

export const BRANCOS_MDIP = 17.7;

export const FECHAMENTO_BRASIL =
  "Em conjunto, os resultados indicam que a violência letal se distribui de maneira racialmente desigual no Brasil.";

export const VIOLENCIA_INSTITUCIONAL = { respostas: 29, afirmativas: 23 } as const;

export function progressoDisparos(progress: number) {
  return Math.min(TOTAL_DISPAROS, Math.max(0, Math.floor(progress * TOTAL_DISPAROS)));
}