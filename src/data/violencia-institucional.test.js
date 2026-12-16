import { describe, expect, test } from "bun:test";
import { INDICADORES_INSTITUCIONAIS, RANKING_INSTITUCIONAL, SENTIMENTOS_INSTITUCIONAIS } from "./violencia-institucional";

describe("Recorte da cartilha da Aliança Pelas Mulheres", () => {
  test("a proporção de vítimas corresponde a 79,3%", () => {
    expect(INDICADORES_INSTITUCIONAIS.percentualVitimas).toBe(79.3);
  });
  test("100% conhecem familiares ou amigas que sofreram violência institucional", () => {
    expect(INDICADORES_INSTITUCIONAIS.percentualConhecemVitimas).toBe(100);
  });
  test("o ranking preserva as quatro categorias e sua ordem", () => {
    expect(RANKING_INSTITUCIONAL).toEqual(["Abuso de poder", "Negligência", "Omissão", "Culpabilização"]);
  });
  test("o recorte de sentimentos contém apenas os seis termos fornecidos", () => {
    expect(SENTIMENTOS_INSTITUCIONAIS).toEqual(["silenciada", "impotente", "violentada", "revoltada", "desprotegida", "desamparada"]);
  });
});