import { describe, expect, test } from "bun:test";
import materia from "./materia.json";
import { SERIE_PM_SP } from "./indicadores";
import { REPORT_PHOTOS } from "./report-photos";
import { REPORT_ALBUMS } from "./report-albums";
import { HIGHLIGHT_SELECTIONS } from "./report-presentation";
import { BUSCA_JUSTICA, CASO_FUNDO } from "./busca-justica";
import { photoCredit } from "../lib/photo-credit";

const blocks = materia.sections.flatMap((section) => section.blocks);

describe("Atualização do Google Docs sem perder a narrativa hipermídia", () => {
  test("A importação registra o documento e a aba fornecidos pela autora", () => {
    expect(materia.source).toEqual({
      documentId: "1wsaLWQnPLJtSxibrGvWJJk-gAEtIrc2jx7uEy8yt62E",
      tabId: "t.0",
    });
  });

  test("Os 83 parágrafos (sem o parágrafo de 2025, sem a nota da PM, levada à linha do tempo, e sem o encerramento antigo) e créditos importados mantêm a ordem da fonte; a nota eleitoral removida não era um parágrafo importado", () => {
    const imported = [...blocks, ...materia.credits].filter((block) => block.sourceIndex !== undefined);
    expect(imported).toHaveLength(83);
    expect(new Set(imported.map((block) => block.id)).size).toBe(83);
    for (let index = 1; index < imported.length; index++) {
      expect(imported[index].sourceIndex).toBeGreaterThan(imported[index - 1].sourceIndex);
    }
  });

  test("O dado atualizado de 2025 corresponde às 672 mortes em serviço no gráfico de SP", () => {
    const text = blocks.find((block) => block.id === 8284)?.runs?.map((run) => run.text).join("") ?? "";
    const deaths = Number(text.match(/2025, quando foram registradas (\d+) mortes/)?.[1]);
    expect(deaths).toBe(672);
    expect(SERIE_PM_SP.find((year) => year.ano === "2025")?.servico).toBe(deaths);
  });

  test("Fotografias e álbuns continuam ligados a parágrafos existentes", () => {
    const ids = new Set(blocks.filter((block) => block.kind === "paragraph").map((block) => block.id));
    expect(REPORT_PHOTOS).toHaveLength(10);
    expect(REPORT_ALBUMS).toHaveLength(4);
    for (const media of [...REPORT_PHOTOS, ...REPORT_ALBUMS]) {
      expect(ids.has(media.afterParagraph)).toBe(true);
    }
  });

  test("Preserva os infográficos existentes e separa apenas câmeras corporais, sem restaurar áudio", () => {
    expect(blocks.filter((block) => block.kind === "chart").map((block) => block.chart)).toEqual(["bauru", "state", "national", "cameras"]);
    expect(blocks.filter((block) => block.kind === "video").map((block) => block.id)).toEqual([6954]);
    expect(blocks.filter((block) => block.kind === "elections").map((block) => block.id)).toEqual([17179]);
    expect(blocks.filter((block) => block.kind === "audio")).toHaveLength(0);
    expect(materia.comparison).toHaveLength(8);
  });

  test("Somente câmeras corporais ficam no meio do capítulo 3", () => {
    const chapter = materia.sections.find((section) => section.id === "seguranca");
    expect(chapter?.blocks.map((block) => block.id)).toEqual([12957, 13382, 13382.5, 13812, 14249]);
    expect(chapter?.blocks.find((block) => block.id === 13382.5)?.chart).toBe("cameras");
    expect(chapter?.blocks.some((block) => block.chart === "bauru")).toBe(false);
  });

  test("A atualização de 15 de dezembro de 2026 registra três mortes em Bauru, segundo a SSP-SP", () => {
    const text = blocks.find((block) => block.id === 7846)?.runs?.map((run) => run.text).join("") ?? "";
    expect(text).toContain("Até 15 de dezembro de 2026, período de atualização desta reportagem, três mortes decorrentes de intervenção policial foram registradas em Bauru, segundo dados da Secretaria da Segurança Pública do Estado de São Paulo (SSP-SP).");
    expect(text).not.toContain("apenas uma morte foi registrada");
  });

  test("Bauru mantém o identificador original e volta após o parágrafo 7846 no primeiro capítulo", () => {
    const chapter = materia.sections.find((section) => section.id === "capitulos");
    const position = chapter?.blocks.findIndex((block) => block.id === 7846) ?? -1;
    expect(position).toBeGreaterThanOrEqual(0);
    expect(chapter?.blocks[position + 1]).toEqual({ id: 7846.5, kind: "chart", chart: "bauru" });
    expect(chapter?.blocks.some((block) => block.chart === "cameras")).toBe(false);
  });

  test("A reportagem termina com a fala de Maria Aparecida, sem o encerramento antigo", () => {
    expect(blocks.some((block) => block.id === 47271 || block.id === 47119)).toBe(false);
    const last = blocks.at(-1);
    expect(last?.kind).toBe("closing");
    expect(last?.runs?.map((run) => run.text).join("")).toBe("“A luta é para sempre, não pode parar”, diz com firmeza.");
    expect(HIGHLIGHT_SELECTIONS.map((selection) => selection.id)).toEqual(expect.arrayContaining([1579, 14249, 24671, 28577, 44349, 45631, 47290]));
  });

  test("A sequência do prêmio segue a ordem pedida, depois da galeria dos movimentos", () => {
    const start = blocks.findIndex((block) => block.id === 46195);
    expect(REPORT_ALBUMS.find((album) => album.id === "album-movimentos")?.afterParagraph).toBe(46195);
    expect(blocks.slice(start + 1).map((block) => block.kind)).toEqual(["paragraph", "paragraph", "paragraph", "award-videos", "paragraph", "paragraph", "paragraph", "paragraph", "paragraph", "closing"]);
    expect(REPORT_PHOTOS.find((photo) => photo.afterParagraph === 47210)?.credit).toBe("OAB Bauru");
    const album = REPORT_ALBUMS.find((item) => item.id === "album-premio");
    expect(album?.afterParagraph).toBe(47250);
    expect(album?.photos.map((photo) => photo.credit)).toEqual(["OAB Bauru", "OAB Bauru", "Samara Meneses"]);
  });

  test("Arquivamento, 27 disparos, velório, vídeo, condenação e linha do tempo seguem a ordem pedida pela autora", () => {
    const chapter = materia.sections.find((section) => section.id === "capitulos")?.blocks ?? [];
    const start = chapter.findIndex((block) => block.id === 2495);
    expect(chapter.slice(start, start + 11).map((block) => [block.id, block.kind])).toEqual([
      [2495, "paragraph"], [2495.3, "paragraph"], [2495.6, "paragraph"], [3064, "shots"], [6639, "paragraph"],
      [6954, "video"], [6995, "paragraph"], [6995.5, "paragraph"], [6995.8, "paragraph"], [7295, "timeline"], [7611, "paragraph"],
    ]);
    const text = (id) => chapter.find((block) => block.id === id)?.runs?.map((run) => run.text).join("") ?? "";
    expect(text(2495)).toContain("foi arquivada em 11 de novembro de 2026");
    expect(text(6995)).toContain("três meses e 18 dias de detenção em regime aberto");
    expect(text(2495)).toContain("policiais militares investigados: o capitão Murilo de Oliveira Lamoso e os cabos Alexsandro Aparecido Ferreira e Rafael Franco Manfio, todos do 13º Batalhão de Ações Especiais de Polícia (BAEP).");
    expect(text(6995.8)).toBe("“Já recorremos e vamos continuar. Enquanto não provarmos a verdade, vamos continuar em todas as instâncias que forem precisas. Aonde tiver que ir, vamos estar lutando para que seja feita a justiça de verdade”, afirmou Nilceia à reportagem.");
    expect(chapter.find((block) => block.id === 6995.8)?.voice).toBe("mother");
    const investigados = ["Murilo de Oliveira Lamoso", "Alexsandro Aparecido Ferreira", "Rafael Franco Manfio"];
    const condenados = ["Washington Antônio Alves", "Daniel da Silva Prates"];
    const arquivamento = BUSCA_JUSTICA.events.at(-1)?.text ?? "";
    expect(investigados.every((name) => arquivamento.includes(name))).toBe(true);
    expect(condenados.some((name) => arquivamento.includes(name) || text(2495).includes(name))).toBe(false);
    expect(BUSCA_JUSTICA.events.filter((event) => investigados.some((name) => event.text.includes(name)))).toHaveLength(1);
    expect(blocks.some((block) => block.kind === "response" && block.id === 7295)).toBe(false);
  });

  test("A linha do tempo tem os sete acontecimentos em ordem, com dois desfechos distintos no final", () => {
    expect(BUSCA_JUSTICA.events.map((event) => event.date)).toEqual([
      "17 de outubro de 2024", "18 de outubro de 2024", "Outubro de 2024", "Após as agressões",
      "Maio de 2026", "4 de novembro de 2026", "10 e 11 de novembro de 2026",
    ]);
    expect(BUSCA_JUSTICA.events.map((event) => "outcome" in event)).toEqual([false, false, false, false, false, true, true]);
  });

  test("A fotografia de fundo da linha do tempo mantém o crédito Expedia/Reprodução", () => {
    expect(photoCredit(CASO_FUNDO.credit)).toBe("Foto: Expedia/Reprodução");
  });
});
