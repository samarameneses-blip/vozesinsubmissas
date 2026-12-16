import { describe, expect, test } from "bun:test";
import materia from "./materia.json";
import { ELECTION_AXES, candidatesForOffice, electionProposalRuns, ASSISTANCE_URL } from "./elections-presentation";

describe("Regras da comparação eleitoral fornecidas pela autora", () => {
  test("Retira apenas memória, mantendo os outros sete eixos na ordem", () => {
    expect(ELECTION_AXES.map((axis) => axis[0][0])).toEqual([
      "Combate ao crime organizado", "Uso da força e controle policial", "Tecnologia e vigilância",
      "Prevenção e políticas sociais", "Sistema prisional e política penal", "Proteção às mulheres",
      "Assistência às vítimas e familiares",
    ]);
  });
  test("Presidência compara Lula e Flávio nas respectivas colunas da fonte", () => {
    expect(candidatesForOffice("presidencia").map(({ name, column }) => [name, column])).toEqual([["Lula", 1], ["Flávio Bolsonaro", 2]]);
  });
  test("Governo paulista compara Haddad e Tarcísio nas respectivas colunas da fonte", () => {
    expect(candidatesForOffice("sp").map(({ name, column }) => [name, column])).toEqual([["Fernando Haddad", 3], ["Tarcísio de Freitas", 4]]);
    expect(candidatesForOffice("todos")).toHaveLength(4);
  });
  test("A assistência de Lula distingue a ausência de proposta da política existente de março de 2026", () => {
    const axis = ELECTION_AXES.find((row) => row[0][0] === "Assistência às vítimas e familiares");
    const text = axis?.[1][0] ?? "";
    expect(text.startsWith("Não foi identificada, nos trechos consultados, uma proposta específica de assistência a familiares de vítimas de violência policial.")).toBe(true);
    expect(text).toContain("em março de 2026 (durante o terceiro mandato)");
    expect(text).toContain("Portaria Interministerial nº 19");
    const runs = electionProposalRuns(axis?.[0][0] ?? "", "lula", text);
    expect(runs.map((run) => run.text).join("")).toBe(text);
    expect(runs.find((run) => run.href)).toEqual({
      text: "Estratégia Nacional de Apoio a Vítimas de Violência Institucional", bold: true,
      href: "https://anasps.org.br/noticias/politica-governo-lanca-estrategia-de-apoio-a-vitimas-de-violencia-institucional/",
    });
    expect(ASSISTANCE_URL).toBe(runs.find((run) => run.href)?.href);
  });
  test("A assistência de Flávio não presume atendimento psicológico ou jurídico", () => {
    const axis = ELECTION_AXES.find((row) => row[0][0] === "Assistência às vítimas e familiares");
    expect(axis?.[2][0]).toBe("O plano de governo de Flávio Bolsonaro não apresenta propostas específicas voltadas às vítimas ou familiares de violência policial. O documento trata apenas de assistência financeira às famílias de vítimas de crimes em geral, por meio do redirecionamento dos recursos hoje destinados às famílias de detentos, sem detalhar atendimento psicológico ou jurídico.");
  });
  test("Não modifica as propostas e fontes dos candidatos paulistas na assistência", () => {
    const row = materia.comparison.find((axis) => axis[0][0] === "Assistência às vítimas e familiares");
    expect(row?.[3]).toEqual(["Não foi identificada uma política específica de assistência a familiares de vítimas de violência policial."]);
    expect(row?.[4]).toEqual(["Prevê acolhimento e atendimento às vítimas de violência sexual e às mulheres em situação de violência, mas não apresenta uma política específica para familiares de vítimas de violência policial.", "pje-PGTF 27-30_Tarcisio_de_Freitas.pdf"]);
  });
});