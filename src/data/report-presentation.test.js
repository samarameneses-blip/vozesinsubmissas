import { describe, expect, test } from "bun:test";
import materia from "./materia.json";
import { HIGHLIGHT_SELECTIONS, SANDRO_QUOTES, CONVENTIONAL_PARAGRAPH, splitQuotation, withSelectedHighlight } from "./report-presentation";

const blocks = materia.sections.flatMap((section) => section.blocks);
const requestedHighlightIds = [11778, 13382, 24164, 27268, 27916, 32223, 37167, 38852, 40225, 41157, 45090];

function sourceCharacters(runs) {
  return runs.flatMap(({ text, highlight, ...marks }) => [...text].map((character) => ({ character, ...marks })));
}

describe("Preservação editorial", () => {
  for (const id of requestedHighlightIds) {
    test(`A nova passagem ${id} recebe grifo sem modificar os trechos importados ou suas marcas`, () => {
      const runs = blocks.find((item) => item.id === id)?.runs ?? [];
      const original = structuredClone(runs);
      const marked = withSelectedHighlight(id, runs);
      expect(marked.some((run) => run.highlight)).toBe(true);
      expect(sourceCharacters(marked)).toEqual(sourceCharacters(original));
      expect(runs).toEqual(original);
    });
  }
  for (const selection of HIGHLIGHT_SELECTIONS) {
    test(`Grifo exclusivo sem alterar a fala de origem: ${selection.id}`, () => {
      const block = blocks.find((item) => item.id === selection.id);
      expect(block?.runs?.length).toBeGreaterThan(0);
      const runs = block?.runs ?? [];
      const marked = withSelectedHighlight(selection.id, runs);
      expect(marked.map((run) => run.text).join("")).toBe(runs.map((run) => run.text).join(""));
      const highlighted = marked.filter((run) => run.highlight).map((run) => run.text).join("").toLowerCase();
      const phrases = HIGHLIGHT_SELECTIONS.filter((item) => item.id === selection.id);
      expect(highlighted).toContain(selection.phrase.replace(/\.$/, "").toLowerCase());
      // Never a whole paragraph: only the selected phrases (plus their final periods) are marked.
      expect(highlighted.length).toBeLessThanOrEqual(phrases.reduce((total, item) => total + item.phrase.length + 1, 0));
    });
  }
  test("Os trechos do arquivamento e da condenação são grifados; o do delegado fica em negrito, sem grifo", () => {
    const count = (id) => HIGHLIGHT_SELECTIONS.filter((item) => item.id === id).length;
    expect([2495, 2495.3, 2495.6, 6995, 6995.5].map(count)).toEqual([1, 1, 1, 2, 2]);
    const delegado = withSelectedHighlight(2495.3, blocks.find((item) => item.id === 2495.3)?.runs ?? []);
    expect(delegado.filter((run) => run.bold).map((run) => run.text).join("")).toBe("o delegado responsável pelo caso classificou como “nebuloso”, segundo reportagem da Ponte Jornalismo, o fato de ter sido encontrada com os jovens uma bolsa contendo drogas");
    expect(delegado.filter((run) => run.bold).every((run) => !run.highlight)).toBe(true);
    expect(delegado.find((run) => run.href)?.bold).toBe(true);
    const marked = withSelectedHighlight(6995.5, blocks.find((item) => item.id === 6995.5)?.runs ?? []);
    expect(marked.filter((run) => run.highlight).map((run) => run.text)).toEqual([
      "apenas Washington e Daniel foram denunciados.",
      "Nilceia, embora apareça nas imagens da ação policial, não foi incluída entre as vítimas consideradas na denúncia.",
    ]);
  });
  test("As informações da Ponte Jornalismo levam às duas reportagens indicadas", () => {
    const link = (id) => blocks.find((item) => item.id === id)?.runs?.filter((run) => run.href).map((run) => [run.text, run.href]);
    expect(link(2495.3)).toEqual([["segundo reportagem da Ponte Jornalismo", "https://ponte.org/mpsp-acolhe-legitima-defesa-de-pms-que-deram-27-tiros-de-fuzil-e-arquiva-caso-de-jovens-mortos/"]]);
    expect(link(6995)).toEqual([["condenados pela Justiça Militar", "https://ponte.org/pms-condenados-agressoes-velorio-bauru/"]]);
    expect(blocks.find((item) => item.id === 2495.3)?.runs?.map((run) => run.text).join("")).toContain("Durante a investigação, porém, o delegado responsável pelo caso classificou como “nebuloso”, segundo reportagem da Ponte Jornalismo, o fato de ter sido encontrada com os jovens uma bolsa contendo drogas que, segundo a apuração, seriam comercializadas exclusivamente por traficantes de outro bairro de Bauru.");
  });
  test("Nenhum outro bloco recebe grifo", () => {
    const ids = new Set(HIGHLIGHT_SELECTIONS.map((item) => item.id));
    const other = blocks.filter((item) => item.runs && !ids.has(item.id));
    expect(other.length).toBeGreaterThan(20);
    for (const block of other) expect(withSelectedHighlight(block.id, block.runs).some((run) => run.highlight)).toBe(false);
  });
  test("Sandro tem apenas a fala separada da narração, preservando tudo", () => {
    expect(SANDRO_QUOTES).toEqual([32223]);
    for (const id of SANDRO_QUOTES) {
      const runs = blocks.find((block) => block.id === id)?.runs ?? [];
      const parts = splitQuotation(runs);
      expect(parts).not.toBeNull();
      expect(parts?.before.length).toBeGreaterThan(0);
      expect(parts?.quote.map((run) => run.text).join("").startsWith("“")).toBe(true);
      expect([...(parts?.before ?? []), ...(parts?.quote ?? []), ...(parts?.after ?? [])].map((run) => run.text).join("")).toBe(runs.map((run) => run.text).join(""));
    }
  });
  test("O parágrafo da mãe sem representante do Estado é convencional", () => {
    expect(CONVENTIONAL_PARAGRAPH).toBe(43835);
    expect(withSelectedHighlight(CONVENTIONAL_PARAGRAPH, blocks.find((block) => block.id === CONVENTIONAL_PARAGRAPH)?.runs ?? []).some((run) => run.highlight)).toBe(false);
  });
});