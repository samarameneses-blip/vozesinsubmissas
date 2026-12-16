import materia from "./materia.json";
import lula from "@/assets/eleicoes/lula.jpeg.asset.json";
import flavio from "@/assets/eleicoes/flavio-bolsonaro.jpg.asset.json";
import haddad from "@/assets/eleicoes/fernando-haddad.jpg.asset.json";
import tarcisio from "@/assets/eleicoes/tarcisio-freitas.jpg.asset.json";
import type { ArticleRun } from "./report-presentation";

export const ELECTION_INTRO = "A reportagem analisou as propostas de segurança pública dos candidatos que disputaram o segundo turno à Presidência da República, Lula e Flávio Bolsonaro, e dos dois principais candidatos ao governo de São Paulo, Fernando Haddad e Tarcísio de Freitas. A escolha dos candidatos paulistas considera que o estado foi cenário de casos de violência policial abordados nesta reportagem. A ausência de uma proposta significa que ela não foi localizada nos documentos consultados.";
export const ASSISTANCE_AXIS = "Assistência às vítimas e familiares";
export const ASSISTANCE_POLICY = "Estratégia Nacional de Apoio a Vítimas de Violência Institucional";
export const ASSISTANCE_URL = "https://anasps.org.br/noticias/politica-governo-lanca-estrategia-de-apoio-a-vitimas-de-violencia-institucional/";

export const ELECTION_CANDIDATES = [
  { id: "lula", name: "Lula", office: "presidencia", column: 1, portrait: lula.url },
  { id: "flavio", name: "Flávio Bolsonaro", office: "presidencia", column: 2, portrait: flavio.url },
  { id: "haddad", name: "Fernando Haddad", office: "sp", column: 3, portrait: haddad.url },
  { id: "tarcisio", name: "Tarcísio de Freitas", office: "sp", column: 4, portrait: tarcisio.url },
] as const;
export const ELECTION_OFFICES = [
  { id: "presidencia", label: "Presidência da República" },
  { id: "sp", label: "Governo de São Paulo" },
] as const;
export type ElectionOffice = "todos" | typeof ELECTION_OFFICES[number]["id"];
export const ELECTION_AXES = materia.comparison.slice(1);

export function candidatesForOffice(office: ElectionOffice) {
  return ELECTION_CANDIDATES.filter((candidate) => office === "todos" || candidate.office === office);
}

/** Add the requested inline link without changing the imported comparison text. */
export function electionProposalRuns(axis: string, candidateId: string, text: string): ArticleRun[] {
  if (axis !== ASSISTANCE_AXIS || candidateId !== "lula") return [{ text }];
  const index = text.indexOf(ASSISTANCE_POLICY);
  if (index < 0) return [{ text }];
  return [
    { text: text.slice(0, index) },
    { text: ASSISTANCE_POLICY, bold: true, href: ASSISTANCE_URL },
    { text: text.slice(index + ASSISTANCE_POLICY.length) },
  ];
}