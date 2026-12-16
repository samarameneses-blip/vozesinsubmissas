import { describe, expect, test } from "bun:test";
import materia from "./materia.json";
import { REPORT_PHOTOS, photosAfterParagraph, isReplacedPhotoPlaceholder } from "./report-photos";

const blocks = materia.sections.flatMap((section) => section.blocks);
const placements = [
  [7611, "A Nilceia foi corajosa", "nilceia-ato-letalidade.jpg"],
  [24671, "Hoje é raro eu ir trabalhar", "maria-fotografias-filho.jpg"],
  [27415, "A impossibilidade de se despedir de Guilherme em paz", "nilceia-vozes-bauru.jpg"],
  [29326, "suporte multi-interdisciplinar", "vozes-rede-maes.jpeg"],
  [38550, "mobilização de recursos para a produção de conhecimento", "vozes-mobilizacao-v2.jpg"],
  [40225, "Eu não vou trazer meu filho de volta", "maria-campanha-oab.jpeg"],
  [43486, "Em entrevista à Agência Pública", "cristiane-mae-ana-clara.png"],
  [44349, "Eu não tenho medo, sabe?", "maria-vozes-mobilizacao.jpg"],
  [45631, "Aquele ipê representa a vida deles", "ipe-memoria-filhos.jpg"],
];

describe("Fotografias nos parágrafos indicados pela autora", () => {
  for (const [id, anchor, filename] of placements) {
    test(`Fotografia após o parágrafo ${id}`, () => {
      const paragraph = blocks.find((block) => block.id === id);
      expect(paragraph?.kind).toBe("paragraph");
      expect(paragraph?.runs?.map((run) => run.text).join("")).toContain(anchor);
      const photos = photosAfterParagraph(id);
      expect(photos).toHaveLength(1);
      expect(photos[0].src.endsWith(`/${filename}`)).toBe(true);
    });
  }

  test("Dez imagens, sem duplicar os três espaços substituídos", () => {
    expect(REPORT_PHOTOS).toHaveLength(10);
    expect(blocks.filter((block) => block.kind === "photo").map((block) => block.id)).toEqual([7611.6, 29326.6, 45631.6]);
    for (const id of [7611.6, 29326.6, 45631.6]) expect(isReplacedPhotoPlaceholder(id)).toBe(true);
    expect(isReplacedPhotoPlaceholder(7611)).toBe(false);
    expect(photosAfterParagraph(560)).toEqual([]);
  });
});