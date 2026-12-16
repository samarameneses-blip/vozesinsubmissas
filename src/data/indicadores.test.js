import { describe, expect, test } from "bun:test";
import { DISPAROS, TOTAL_DISPAROS, SERIE_PM_SP, DADOS_BAURU, TOTAL_BAURU, RECORTE_RACIAL, VIOLENCIA_INSTITUCIONAL, progressoDisparos, INICIO_REGISTROS_BAURU, PERFIL_BAURU, TOTAL_NEGRAS_BAURU, PERCENTUAL_HOMENS_BAURU, PERCENTUAL_NEGRAS_BAURU, CAMERAS_BAURU, MDIP_BRASIL, PARTICIPACAO_MVI, INTRO_RACIAL, BRANCOS_MDIP, FECHAMENTO_BRASIL } from "./indicadores";

describe("Números do documento da autora", () => {
  test("27 disparos distribuídos em 15, 6 e 6", () => {
    expect(DISPAROS).toEqual([15, 6, 6]);
    expect(TOTAL_DISPAROS).toBe(27);
  });
  test("Série de mortes por PMs em SP, 2017 a 2025, com serviço, folga e total", () => {
    expect(SERIE_PM_SP.map((d) => [d.ano, d.servico, d.folga, d.total])).toEqual([
      ["2017", 653, 217, 870],
      ["2018", 663, 175, 838],
      ["2019", 720, 121, 841],
      ["2020", 669, 126, 795],
      ["2021", 437, 120, 557],
      ["2022", 262, 134, 396],
      ["2023", 357, 106, 463],
      ["2024", 653, 127, 780],
      ["2025", 672, 104, 776],
    ]);
  });
  test("Totais batem com a soma de serviço e folga em todos os anos", () => {
    for (const d of SERIE_PM_SP) expect(d.servico + d.folga).toBe(d.total);
  });
  test("Destaques editoriais da série de SP", () => {
    expect(Number(((720 - 262) / 720 * 100).toFixed(1))).toBe(63.6);
    expect(Number((672 / 776 * 100).toFixed(1))).toBe(86.6);
  });
  test("Bauru usa a série de 2023 a 2025 fornecida pela autora", () => {
    expect(DADOS_BAURU).toEqual([{ ano: "2023", mortes: 8 }, { ano: "2024", mortes: 14 }, { ano: "2025", mortes: 11 }]);
  });
  test("33 mortes em Bauru entre 2023 e 2025", () => {
    expect(TOTAL_BAURU).toBe(33);
  });
  test("2024 é o maior valor da série exibida; registros começam em 2013", () => {
    expect(DADOS_BAURU.reduce((maior, item) => item.mortes > maior.mortes ? item : maior)).toEqual({ ano: "2024", mortes: 14 });
    expect(INICIO_REGISTROS_BAURU).toBe(2013);
  });
  test("32 das 33 vítimas eram homens, equivalentes a 96,97%", () => {
    expect(PERFIL_BAURU.homens).toBe(32);
    expect(PERFIL_BAURU.homens + PERFIL_BAURU.mulheres).toBe(33);
    expect(PERCENTUAL_HOMENS_BAURU).toBe(96.97);
  });
  test("vítimas tinham entre 17 e 49 anos", () => {
    expect([PERFIL_BAURU.idadeMinima, PERFIL_BAURU.idadeMaxima]).toEqual([17, 49]);
  });
  test("recorte racial: 18 pardas, 3 pretas e 12 brancas", () => {
    expect(PERFIL_BAURU.raca).toEqual([{ categoria: "pardas", mortes: 18 }, { categoria: "pretas", mortes: 3 }, { categoria: "brancas", mortes: 12 }]);
    expect(PERFIL_BAURU.raca.reduce((total, grupo) => total + grupo.mortes, 0)).toBe(33);
  });
  test("pretas e pardas somam 21 vítimas negras, equivalentes a 63,6%", () => {
    expect(TOTAL_NEGRAS_BAURU).toBe(21);
    expect(PERCENTUAL_NEGRAS_BAURU).toBe(63.6);
  });
  test("câmeras iniciadas em janeiro de 2026 e três mortes registradas até 15 de dezembro de 2026", () => {
    expect(CAMERAS_BAURU).toEqual({ inicio: "2026-01", periodoAte: "2026-12-15", mortes: 3 });
  });
  test("Recortes raciais não misturam MVI, homicídio e MDIP", () => {
    expect(RECORTE_RACIAL.map((d) => d.percentual)).toEqual([79.7, 79.9, 82]);
  });
  test("23 de 29 respondentes equivalem a 79,3%, não 80% exatos", () => {
    expect(VIOLENCIA_INSTITUCIONAL).toEqual({ respostas: 29, afirmativas: 23 });
    expect(Number((23 / 29 * 100).toFixed(1))).toBe(79.3);
  });
  test("Progresso mantém os 27 disparos dentro dos limites", () => {
    expect(progressoDisparos(-1)).toBe(0);
    expect(progressoDisparos(0.5)).toBe(13);
    expect(progressoDisparos(1)).toBe(27);
    expect(progressoDisparos(2)).toBe(27);
  });
});

describe("Infográfico nacional — a letalidade policial no Brasil · 2025", () => {
  test("6.602 MDIP, taxa de 3,1 por 100 mil e aumento de 5,4%", () => {
    expect(MDIP_BRASIL.mortes).toBe(6602);
    expect(MDIP_BRASIL.taxaPor100Mil).toBe(3.1);
    expect(MDIP_BRASIL.aumento).toBe(5.4);
    expect(MDIP_BRASIL.legenda).toBe(
      "Mortes decorrentes de intervenção policial (MDIP), em serviço ou fora de serviço, registradas em 2025."
    );
  });
  test("16,2% das MVI e a leitura de uma em cada seis", () => {
    expect(PARTICIPACAO_MVI.percentual).toBe(16.2);
    expect(PARTICIPACAO_MVI.umaEm).toBe(6);
    expect(PARTICIPACAO_MVI.legenda).toBe(
      "Das mortes violentas intencionais (MVI) registradas em 2025 foram decorrentes de intervenção policial."
    );
    expect(PARTICIPACAO_MVI.frase).toBe(
      "Uma em cada seis mortes violentas intencionais no país foi de autoria de policiais civis e militares."
    );
  });
  test("as três barras comparam negras em MVI, homicídio doloso e MDIP", () => {
    expect(INTRO_RACIAL).toBe(
      "A população negra concentra a maior parcela das vítimas em todas as categorias de mortes violentas intencionais."
    );
    expect(RECORTE_RACIAL.map((d) => [d.categoria, d.percentual])).toEqual([
      ["Mortes violentas intencionais (MVI)", 79.7],
      ["Homicídio doloso, com intenção de matar", 79.9],
      ["Mortes decorrentes de intervenção policial (MDIP)", 82],
    ]);
  });
  test("só a barra de MDIP recebe destaque", () => {
    expect(RECORTE_RACIAL.filter((d) => d.destaque).map((d) => d.categoria)).toEqual([
      "Mortes decorrentes de intervenção policial (MDIP)",
    ]);
  });
  test("17,7% brancas nas MDIP e a frase de fechamento", () => {
    expect(BRANCOS_MDIP).toBe(17.7);
    expect(FECHAMENTO_BRASIL).toBe(
      "Em conjunto, os resultados indicam que a violência letal se distribui de maneira racialmente desigual no Brasil."
    );
  });
});