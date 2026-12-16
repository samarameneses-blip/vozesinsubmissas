import { expect, test } from "bun:test";
import { REPORT_ALBUMS, albumsAfterParagraph } from "./report-albums";
const movements = albumsAfterParagraph(46195)[0];
test("Álbuns nos trechos indicados", () => {
  expect(albumsAfterParagraph(24164)[0].photos).toHaveLength(3);
  expect(albumsAfterParagraph(30508)[0].photos).toHaveLength(5);
  expect(movements.photos).toHaveLength(7);
  expect(REPORT_ALBUMS.filter((a) => a.id === "album-maria").flatMap((a) => a.photos).every((p) => p.credit === "Samara Meneses")).toBe(true);
});
test("Os três intertítulos originais precedem suas galerias", () => {
  expect(REPORT_ALBUMS.filter((a) => !a.hideTitle).map((a) => a.title)).toEqual([
    "As lembranças de um filho alegre",
    "As memórias que ficam",
    "Movimentos de mães se espalham por todo o país",
  ]);
});
test("O álbum de Luís apresenta a linha fina e as três legendas na ordem enviada", () => {
  const maria = albumsAfterParagraph(24164)[0];
  expect(maria.intro).toBe("Fotografias do álbum de infância de Luís, filho de Maria Aparecida.");
  expect(maria.photos.map((p) => p.caption)).toEqual([
    "Luís era o caçula de três irmãos.",
    "Luís era pedreiro, profissão que aprendeu com o avô.",
    "Aos 21 anos, Luís foi morto durante uma operação do 13º BAEP. Ele deixou um filho de apenas 10 meses.",
  ]);
});
test("As sete fotografias dos movimentos preservam a sequência enviada", () => {
  expect(movements.photos.map((photo) => photo.src.split("/").pop())).toEqual([
    "movimentos-paulo-pinto.webp",
    "movimentos-maes-de-maio.webp",
    "movimentos-rede-nacional.png",
    "movimentos-maes-de-acari.jpeg",
    "movimentos-debora-maria.jpg",
    "movimentos-tomaz-silva.jpg",
    "movimentos-manguinhos.jpg",
  ]);
});
test.each([
  [0, "Paulo Pinto/Agência Brasil."],
  [1, "Akemi Nitahara/Agência Brasil."],
  [2, "Rede Nacional de Mães e Familiares."],
  [3, "MDHC."],
  [4, "Gabriel Guerra/Conectas."],
  [5, "Tomaz Silva/Agência Brasil."],
  [6, "Pedro Prado/Ponte Jornalismo."],
])("A fotografia %i mantém sua autoria fornecida", (index, credit) => {
  expect(movements.photos[index].credit).toBe(credit);
});
test("Álbum de Ricky: legendas distribuídas e crédito de arquivo pessoal", () => {
  const r = albumsAfterParagraph(30508)[0].photos;
  expect(r.map((p) => p.caption)).toEqual([
    "Ricky Silva tinha 24 anos quando foi morto por policiais militares, em julho de 2023, em Bauru.",
    "Ricky Silva tinha 24 anos quando foi morto por policiais militares, em julho de 2023, em Bauru.",
    "O jovem morava em Bauru havia menos de um ano quando foi morto.",
    "O jovem morava em Bauru havia menos de um ano quando foi morto.",
    "“Eu sempre, sempre lutei pelo meu filho.”",
  ]);
  expect(r[4].captionAuthor).toBe("— Sandro Cardoso da Silva, pai de Ricky.");
  expect(r.every((p) => p.credit === "Arquivo pessoal/Reprodução")).toBe(true);
});
