import { describe, expect, test } from "bun:test";
import { photoCredit } from "./photo-credit";

describe("Créditos fotográficos externos e da autora", () => {
  test("Crédito externo recebe Reprodução ao final", () => {
    expect(photoCredit("Paulo Pinto/Agência Brasil")).toBe("Foto: Paulo Pinto/Agência Brasil/Reprodução");
  });
  test("Fotografias de Samara Meneses não recebem Reprodução", () => {
    expect(photoCredit("Samara Meneses")).toBe("Foto: Samara Meneses");
    expect(photoCredit("Samara Meneses Brito")).toBe("Foto: Samara Meneses Brito");
  });
  test("Reprodução prévia é posicionada no final sem duplicação", () => {
    expect(photoCredit("Reprodução/Instagram (Vozes das Periferias)")).toBe("Foto: Instagram (Vozes das Periferias)/Reprodução");
    expect(photoCredit("Foto: MDHC/Reprodução.")).toBe("Foto: MDHC/Reprodução");
  });
  test("Autoria não fornecida não é inventada", () => {
    expect(photoCredit("")).toBe("");
  });
});