import fundo from "@/assets/teatro-arena-parque.png.asset.json";

/** Linha do tempo fornecida pela autora; textos exibidos exatamente como enviados. */
export const BUSCA_JUSTICA = {
  title: "Resumo do caso",
  subtitle: "Bauru (SP) | 2024–2026",
  events: [
    { date: "17 de outubro de 2024", title: "As mortes", text: "Luís Silvestre da Silva Neto, de 21 anos, e Guilherme Alves Marques de Oliveira, de 18, são mortos durante uma ação da Polícia Militar no Jardim Vitória, em Bauru." },
    { date: "18 de outubro de 2024", title: "A violência no velório", text: "No dia seguinte às mortes, policiais militares invadem o velório de Guilherme e agridem familiares, incluindo sua mãe, Nilceia, e seu outro filho." },
    { date: "Outubro de 2024", title: "Afastamento dos policiais", text: "Três policiais militares envolvidos na ocorrência são afastados da corporação." },
    { date: "Após as agressões", title: "Posicionamento da Polícia Militar", text: "Em nota, a Polícia Militar de São Paulo informou que os agentes envolvidos respondiam a procedimentos disciplinares no âmbito administrativo e que acompanhava a tramitação do caso na Justiça para adoção das medidas cabíveis. O inquérito referente às agressões foi encaminhado ao Tribunal de Justiça Militar." },
    { date: "Maio de 2026", title: "Denúncia dos policiais", text: "O Ministério Público de São Paulo denuncia os cabos Washington Antônio Alves e Daniel da Silva Prates por lesão corporal leve contra familiares durante o velório." },
    { date: "4 de novembro de 2026", title: "Condenação pelas agressões", text: "Washington Antônio Alves e Daniel da Silva Prates são condenados pela Justiça Militar a três meses e 18 dias de detenção, em regime aberto, por lesão corporal leve.", outcome: "Desfecho · agressões no velório" },
    { date: "10 e 11 de novembro de 2026", title: "Arquivamento da investigação das mortes", text: "Em 10 de novembro, o Ministério Público pede o arquivamento da investigação sobre as mortes de Luís e Guilherme, que tinha como investigados o capitão Murilo de Oliveira Lamoso e os cabos Alexsandro Aparecido Ferreira e Rafael Franco Manfio, do 13º BAEP. No dia 11, a Justiça acolhe o pedido e determina o arquivamento do caso.", outcome: "Desfecho · investigação das mortes" },
  ],
} as const satisfies { title: string; subtitle: string; events: readonly { date: string; title: string; text: string; outcome?: string }[] };

/** Fotografia de fundo da linha do tempo; autoria informada pela autora da reportagem. */
export const CASO_FUNDO = {
  src: fundo.url,
  credit: "Expedia",
  alt: "Teatro de arena ao ar livre, com arquibancada semicircular de concreto, palco circular sobre a água e placas de concreto ao fundo.",
} as const;
