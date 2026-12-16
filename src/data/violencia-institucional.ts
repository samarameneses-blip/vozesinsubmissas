import mulheres from "@/assets/institucional/mulheres-violencia-institucional-v2.png.asset.json";
import brasilia from "@/assets/institucional/instituicoes-brasilia.jpeg.asset.json";
import punho from "@/assets/institucional/punho-mulheres.png.asset.json";
import megafone from "@/assets/institucional/megafone-mulheres.png.asset.json";
import { VIOLENCIA_INSTITUCIONAL } from "./indicadores";

/** Presentation-only data: never modify the imported article to compose these scenes. */
export const INSTITUCIONAL_MEDIA = {
  mulheres: { src: mulheres.url, width: 1920, height: 1080, credit: "Foto: Fernando Frazão/Agência Brasil/Arquivo" },
  brasilia: { src: brasilia.url, width: 1654, height: 1102, credit: null },
  punho: { src: punho.url },
  megafone: { src: megafone.url },
} as const;

export const INDICADORES_INSTITUCIONAIS = {
  percentualVitimas: Number((VIOLENCIA_INSTITUCIONAL.afirmativas / VIOLENCIA_INSTITUCIONAL.respostas * 100).toFixed(1)),
  percentualConhecemVitimas: 100,
} as const;

export const DIMENSOES_INSTITUCIONAIS = [
  {
    titulo: "Atos institucionais",
    manifestacao: "Condutas diretas de agentes ou instituições públicas que constrangem, intimidam ou produzem danos à saúde mental e física.",
    categorias: "Abuso de poder; ameaça.",
    elementos: "Humilhação; intimidação; tratamento hostil.",
  },
  {
    titulo: "Omissões institucionais",
    manifestacao: "Ausência de acolhimento, proteção, informação, investigação ou encaminhamento adequado diante da demanda apresentada.",
    categorias: "Negligência; omissão.",
    elementos: "Descontinuidade do atendimento; ausência de resposta; abandono institucional.",
  },
  {
    titulo: "Discursos institucionais",
    manifestacao: "Falas, registros ou abordagens que desacreditam, responsabilizam ou expõem a mulher.",
    categorias: "Culpabilização.",
    elementos: "Descredibilização da palavra; revitimização; julgamento moral.",
  },
] as const;

export const RANKING_INSTITUCIONAL = ["Abuso de poder", "Negligência", "Omissão", "Culpabilização"] as const;
export const SENTIMENTOS_INSTITUCIONAIS = ["silenciada", "impotente", "violentada", "revoltada", "desprotegida", "desamparada"] as const;