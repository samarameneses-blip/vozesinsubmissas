/** Supplied camera data; keep local deployment separate from statewide review. */
export const IMPLANTACAO_CAMERAS = {
  batalhao: "13º BAEP",
  recebidas: 84,
  recebidasEm: "2026-01",
} as const;

export const MONITORAMENTO_CAMERAS = {
  abrangencia: "Estado de São Paulo",
  periodoDe: "2025-08",
  periodoAte: "2026-06",
  videosRevisadosPercentual: 96.67,
  possiveisNaoConformidadesPercentual: 3.28,
  naoConformidadesComprovadas: false,
} as const;

export const FUNCIONAMENTO_CAMERAS = {
  recuperacaoAnteriorSegundos: 90,
  reativacaoAutomaticaAteSegundos: 60,
} as const;