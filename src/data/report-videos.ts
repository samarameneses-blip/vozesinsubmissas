import discurso from "@/assets/vozes-premio-oab-discurso.mp4.asset.json";
import discursoCapa from "@/assets/vozes-premio-video-discurso.jpg.asset.json";
import homenagem from "@/assets/vozes-premio-oab-mesa-de-honra.mp4.asset.json";
import homenagemCapa from "@/assets/vozes-premio-video-homenagem.jpg.asset.json";

export type ReportVideo = { src: string; poster: string; label: string; caption: string; note?: string; credit: string };

/** Recordings supplied by the author for the award sequence; captions exactly as sent. */
export const AWARD_VIDEOS: ReportVideo[] = [
  {
    src: discurso.url,
    poster: discursoCapa.url,
    label: "Discurso de Nilceia Alves na cerimônia de entrega do Troféu Direitos Humanos",
    caption: "Nilceia Alves discursa durante a entrega do Troféu Direitos Humanos Dr. Gastão de Moura Maia Filho, em Bauru.",
    credit: "Samara Meneses",
  },
  {
    src: homenagem.url,
    poster: homenagemCapa.url,
    label: "Homenagem musical de Vinão Mandinga ao movimento Vozes das Periferias",
    caption: "O artista e produtor cultural Vinão Mandinga apresenta uma homenagem musical ao movimento Vozes das Periferias.",
    note: "Vinicius Thomas, conhecido como Vinão Mandinga, é artista, produtor cultural, educador social e arte-educador de Bauru (SP), formado em Produção Audiovisual.",
    credit: "Samara Meneses",
  },
];
