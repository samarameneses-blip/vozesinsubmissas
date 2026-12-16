import { describe, expect, test } from "bun:test";
import { BAURU_PHOTOS, BRASIL_PHOTOS } from "./infografico-photos";

describe("Fotografias originais fornecidas para o infográfico de Bauru", () => {
  test("a primeira foto mantém a autoria de Rovena Rosa e as dimensões originais", () => {
    expect(BAURU_PHOTOS.afterSeries.credit).toBe("Rovena Rosa/Agência Brasil");
    expect(BAURU_PHOTOS.afterSeries.src.endsWith("/abordagem-policial-rovena-rosa.png")).toBe(true);
    expect([BAURU_PHOTOS.afterSeries.width, BAURU_PHOTOS.afterSeries.height]).toEqual([800, 500]);
  });

  test("a foto destinada às câmeras corporais mantém a autoria de Paulo Pinto e as dimensões originais", () => {
    expect(BAURU_PHOTOS.cameras.credit).toBe("Paulo Pinto/Agência Brasil");
    expect(BAURU_PHOTOS.cameras.src.endsWith("/camera-corporal-paulo-pinto.jpg")).toBe(true);
    expect([BAURU_PHOTOS.cameras.width, BAURU_PHOTOS.cameras.height]).toEqual([1040, 780]);
  });
});

describe("Fotografia de fundo do infográfico nacional", () => {
  test("mantém o crédito Mídia Ninja / Flickr.com e as dimensões originais", () => {
    expect(BRASIL_PHOTOS.fundo.credit).toBe("Mídia Ninja / Flickr.com");
    expect(BRASIL_PHOTOS.fundo.src.endsWith("/policiais-rj-midia-ninja.webp")).toBe(true);
    expect([BRASIL_PHOTOS.fundo.width, BRASIL_PHOTOS.fundo.height]).toEqual([1024, 683]);
  });
});
