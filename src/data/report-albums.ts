import m1 from "@/assets/albuns/maria-luizinho-1.jpg.asset.json";
import m2 from "@/assets/albuns/maria-luizinho-2.jpg.asset.json";
import m3 from "@/assets/albuns/maria-luizinho-3.jpg.asset.json";
import s1 from "@/assets/albuns/sandro-ricky-1.jpg.asset.json";
import s2 from "@/assets/albuns/sandro-ricky-2.jpg.asset.json";
import s3 from "@/assets/albuns/sandro-ricky-3.jpg.asset.json";
import s4 from "@/assets/albuns/sandro-ricky-4.jpg.asset.json";
import s5 from "@/assets/albuns/sandro-ricky-5.jpg.asset.json";
import pinto from "@/assets/albuns/movimentos-paulo-pinto.webp.asset.json";
import maio from "@/assets/albuns/movimentos-maes-de-maio.webp.asset.json";
import rede from "@/assets/albuns/movimentos-rede-nacional.png.asset.json";
import acari from "@/assets/albuns/movimentos-maes-de-acari.jpeg.asset.json";
import debora from "@/assets/albuns/movimentos-debora-maria.jpg.asset.json";
import tomaz from "@/assets/albuns/movimentos-tomaz-silva.jpg.asset.json";
import premioGrupo from "@/assets/vozes-premio-oab-grupo.jpg.asset.json";
import premioDiscurso from "@/assets/vozes-premio-oab-discurso.jpg.asset.json";
import premioLateral from "@/assets/vozes-premio-oab-positivo.jpg.asset.json";
import manguinhos from "@/assets/albuns/movimentos-manguinhos.jpg.asset.json";

export type AlbumPhoto = { src: string; width: number; height: number; alt: string; caption?: string; captionAuthor?: string; credit?: string };
export type ReportAlbum = { id: string; afterParagraph: number; label: string; title: string; hideTitle?: boolean; intro?: string; photos: AlbumPhoto[] };

const maria = (src: string, width: number, height: number, caption: string): AlbumPhoto => ({ src, width, height, alt: caption, caption, credit: "Samara Meneses" });
const sandro = (src: string, width: number, height: number, caption: string, captionAuthor?: string): AlbumPhoto => ({ src, width, height, alt: "Fotografia de Ricky Silva, filho de Sandro Cardoso da Silva", caption, ...(captionAuthor ? { captionAuthor } : {}), credit: "Arquivo pessoal/Reprodução" });
const RICKY_1 = "Ricky Silva tinha 24 anos quando foi morto por policiais militares, em julho de 2023, em Bauru.";
const RICKY_2 = "O jovem morava em Bauru havia menos de um ano quando foi morto.";

/** Presentation-only albums placed after source paragraph IDs; empty albums render a reserved space. */
export const REPORT_ALBUMS: ReportAlbum[] = [
  { id: "album-maria", afterParagraph: 24164, label: "Maria Aparecida", title: "As lembranças de um filho alegre", intro: "Fotografias do álbum de infância de Luís, filho de Maria Aparecida.", photos: [
    maria(m1.url, 5712, 4284, "Luís era o caçula de três irmãos."),
    maria(m2.url, 5712, 4284, "Luís era pedreiro, profissão que aprendeu com o avô."),
    maria(m3.url, 4032, 3024, "Aos 21 anos, Luís foi morto durante uma operação do 13º BAEP. Ele deixou um filho de apenas 10 meses."),
  ] },
  { id: "album-sandro", afterParagraph: 30508, label: "Sandro", title: "As memórias que ficam", photos: [sandro(s1.url, 960, 1280, RICKY_1), sandro(s2.url, 960, 1280, RICKY_1), sandro(s3.url, 488, 664, RICKY_2), sandro(s4.url, 519, 639, RICKY_2), sandro(s5.url, 960, 1280, "“Eu sempre, sempre lutei pelo meu filho.”", "— Sandro Cardoso da Silva, pai de Ricky.")] },
  { id: "album-movimentos", afterParagraph: 46195, label: "Movimentos", title: "Movimentos de mães se espalham por todo o país", photos: [
    { src: pinto.url, width: 770, height: 513, alt: "Mulheres em manifestação contra a violência policial, diante de uma faixa por justiça.", credit: "Paulo Pinto/Agência Brasil." },
    { src: maio.url, width: 1170, height: 700, alt: "Mulher ergue o punho diante de uma faixa das Mães de Maio.", caption: "Mães de Maio.", credit: "Akemi Nitahara/Agência Brasil." },
    { src: rede.url, width: 500, height: 332, alt: "Mulheres com cartazes e uma faixa de encontro de mães e familiares de vítimas.", credit: "Rede Nacional de Mães e Familiares." },
    { src: acari.url, width: 1536, height: 1024, alt: "Mães de Acari e familiares exibem certidões diante do Cristo Redentor.", caption: "Mães de Acari recebem certidões retificadas.", credit: "MDHC." },
    { src: debora.url, width: 1920, height: 1280, alt: "Débora Maria da Silva, cofundadora do Mães de Maio.", caption: "Débora Maria da Silva, cofundadora do Mães de Maio.", credit: "Gabriel Guerra/Conectas." },
    { src: tomaz.url, width: 1536, height: 1022, alt: "Mulheres reunidas com camisetas e fotografias em memória das vítimas.", credit: "Tomaz Silva/Agência Brasil." },
    { src: manguinhos.url, width: 1140, height: 760, alt: "Duas mulheres se abraçam durante um encontro em Manguinhos.", caption: "Mães de vítimas da violência policial participam de encontro em Manguinhos.", credit: "Pedro Prado/Ponte Jornalismo." },
  ] },
  { id: "album-premio", afterParagraph: 47250, label: "Premiação", title: "Fotografias da cerimônia de premiação", hideTitle: true, photos: [
    { src: premioGrupo.url, width: 1080, height: 720, alt: "Integrantes do Vozes das Periferias e representantes da OAB Bauru posam no palco com a faixa do movimento.", credit: "OAB Bauru" },
    { src: premioDiscurso.url, width: 1080, height: 720, alt: "Mulher discursa ao microfone, com o troféu na mão, diante do grupo reunido no palco com a faixa do movimento.", credit: "OAB Bauru" },
    { src: premioLateral.url, width: 1920, height: 1080, alt: "Grupo reunido no palco segura a faixa “Vozes das Periferias de Bauru/SP”, em registro lateral.", credit: "Samara Meneses" },
  ] },
];

export function albumsAfterParagraph(id: number) {
  return REPORT_ALBUMS.filter((a) => a.afterParagraph === id);
}
