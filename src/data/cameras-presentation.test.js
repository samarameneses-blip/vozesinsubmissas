import { describe, expect, test } from "bun:test";
import { IMPLANTACAO_CAMERAS, MONITORAMENTO_CAMERAS, FUNCIONAMENTO_CAMERAS } from "./cameras-presentation";

describe("Câmeras corporais — recortes fornecidos pela autora", () => {
  test("13º BAEP recebeu 84 câmeras em janeiro de 2026", () => {
    expect(IMPLANTACAO_CAMERAS).toEqual({ batalhao: "13º BAEP", recebidas: 84, recebidasEm: "2026-01" });
  });
  test("monitoramento é estadual, de agosto de 2025 a junho de 2026", () => {
    expect(MONITORAMENTO_CAMERAS.abrangencia).toBe("Estado de São Paulo");
    expect([MONITORAMENTO_CAMERAS.periodoDe, MONITORAMENTO_CAMERAS.periodoAte]).toEqual(["2025-08", "2026-06"]);
  });
  test("média de vídeos revisados é 96,67%", () => {
    expect(MONITORAMENTO_CAMERAS.videosRevisadosPercentual).toBe(96.67);
  });
  test("3,28% são possíveis não conformidades, não infrações comprovadas", () => {
    expect(MONITORAMENTO_CAMERAS.possiveisNaoConformidadesPercentual).toBe(3.28);
    expect(MONITORAMENTO_CAMERAS.naoConformidadesComprovadas).toBe(false);
  });
  test("recuperação alcança os 90 segundos anteriores à ativação", () => {
    expect(FUNCIONAMENTO_CAMERAS.recuperacaoAnteriorSegundos).toBe(90);
  });
  test("reativação automática é prevista em até 60 segundos", () => {
    expect(FUNCIONAMENTO_CAMERAS.reativacaoAutomaticaAteSegundos).toBe(60);
  });
});