import nilceiaAto from "@/assets/nilceia-ato-letalidade.jpg.asset.json";
import mariaFotos from "@/assets/maria-fotografias-filho.jpg.asset.json";
import nilceiaVozes from "@/assets/nilceia-vozes-bauru.jpg.asset.json";
import redeMaes from "@/assets/vozes-rede-maes.jpeg.asset.json";
import mobilizacao from "@/assets/vozes-mobilizacao-v2.jpg.asset.json";
import mariaOab from "@/assets/maria-campanha-oab.jpeg.asset.json";
import cristiane from "@/assets/cristiane-mae-ana-clara.png.asset.json";
import mariaVozes from "@/assets/maria-vozes-mobilizacao.jpg.asset.json";
import premioTrofeu from "@/assets/vozes-premio-oab-trofeu.jpg.asset.json";
import ipeMemoria from "@/assets/ipe-memoria-filhos.jpg.asset.json";

export type ReportPhoto = {
  afterParagraph: number;
  replacesPlaceholder?: number;
  src: string;
  width: number;
  height: number;
  caption?: string;
  credit: string;
  alt: string;
};

/** Presentation-only placements: the imported article and its inline marks stay untouched. */
export const REPORT_PHOTOS: ReportPhoto[] = [
  {
    afterParagraph: 7611,
    replacesPlaceholder: 7611.6,
    src: nilceiaAto.url,
    width: 768,
    height: 472,
    caption: "Nilceia Alves Rodrigues em ato contra a letalidade policial: invasão e agressão por PMs no velório do filho. Nilceia está ao centro, segurando o microfone.",
    credit: "Samara Meneses",
    alt: "Nilceia Alves Rodrigues em ato contra a letalidade policial, ao lado de mulheres e de uma faixa por justiça.",
  },
  {
    afterParagraph: 24671,
    src: mariaFotos.url,
    width: 1920,
    height: 1440,
    caption: "Maria Aparecida é uma das fundadoras do movimento Vozes das Periferias, que busca justiça e apoio para vítimas e familiares de vítimas de violência policial.",
    credit: "Samara Meneses",
    alt: "Maria Aparecida, com as fotos do filho",
  },
  {
    afterParagraph: 27415,
    src: nilceiaVozes.url,
    width: 1920,
    height: 1080,
    caption: "Nilceia Alves em ato do Vozes das Periferias em Bauru.",
    credit: "Reprodução/Instagram (Vozes das Periferias)",
    alt: "Nilceia Alves em ato do Vozes das Periferias em Bauru.",
  },
  {
    afterParagraph: 29326,
    replacesPlaceholder: 29326.6,
    src: redeMaes.url,
    width: 1179,
    height: 636,
    caption: "Manifestação do movimento Vozes das Periferias: rede de apoio entre mães de vítimas",
    credit: "Matheus Faustino",
    alt: "Mulheres caminham de mãos dadas em manifestação do movimento Vozes das Periferias.",
  },
  {
    afterParagraph: 38550,
    src: mobilizacao.url,
    width: 1254,
    height: 1080,
    caption: "Manifestação do movimento Vozes das Periferias em frente à Câmara Municipal de Bauru (SP).",
    credit: "Reprodução/Instagram (Vozes das Periferias)",
    alt: "Participantes de um ato do Vozes das Periferias junto a faixas e fotografias.",
  },
  {
    afterParagraph: 40225,
    src: mariaOab.url,
    width: 1179,
    height: 1412,
    caption: "Maria Aparecida no lançamento da Campanha Estadual Permanente Contra a Tortura, realizado em 2026, na sede da 21ª Subseção da OAB Bauru.",
    credit: "Divulgação/OAB Bauru",
    alt: "Maria Aparecida fala ao microfone no lançamento da Campanha Estadual Permanente Contra a Tortura na OAB Bauru.",
  },
  {
    afterParagraph: 43486,
    src: cristiane.url,
    width: 1080,
    height: 720,
    caption: "Cristiane Gomes da Silva, mãe de Ana Clara",
    credit: "Reprodução/Redes sociais",
    alt: "Cristiane Gomes da Silva, mãe de Ana Clara",
  },
  {
    afterParagraph: 44349,
    src: mariaVozes.url,
    width: 1920,
    height: 1440,
    caption: "Maria Aparecida Santos, do movimento Vozes das Periferias: mães transformam luto em mobilização política contra a violência policial",
    credit: "Samara Meneses",
    alt: "Maria Aparecida Santos com uma faixa por justiça e fotografias das vítimas.",
  },
  {
    afterParagraph: 45631,
    replacesPlaceholder: 45631.6,
    src: ipeMemoria.url,
    width: 1440,
    height: 1800,
    credit: "Reprodução/Instagram (Vozes das Periferias)",
    alt: "Plantio de um ipê em memória dos filhos.",
  },
  {
    afterParagraph: 47210,
    src: premioTrofeu.url,
    width: 1080,
    height: 720,
    caption: "Maria Aparecida, ao centro, segura o troféu; ao lado dela, de blazer preto, Nilceia Alves.",
    credit: "OAB Bauru",
    alt: "Quatro mulheres do movimento Vozes das Periferias seguram juntas o troféu durante a cerimônia de premiação.",
  },
];

export function photosAfterParagraph(id: number): ReportPhoto[] {
  return REPORT_PHOTOS.filter((photo) => photo.afterParagraph === id);
}

export function isReplacedPhotoPlaceholder(id: number): boolean {
  return REPORT_PHOTOS.some((photo) => photo.replacesPlaceholder === id);
}