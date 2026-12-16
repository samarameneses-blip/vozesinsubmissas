const abordagem = { url: "/media/infografico/abordagem-policial-rovena-rosa.png" };
const cameraCorporal = { url: "/media/infografico/camera-corporal-paulo-pinto.jpg" };
const policiaisRj = { url: "/media/infografico/policiais-rj-midia-ninja.webp" };

export type InfographicPhoto = {
  src: string;
  width: number;
  height: number;
  credit: string;
  alt: string;
};

export const BAURU_PHOTOS = {
  afterSeries: {
    src: abordagem.url,
    width: 800,
    height: 500,
    credit: "Rovena Rosa/Agência Brasil",
    alt: "Fotografia em preto e branco de policiais durante uma abordagem, com uma pessoa deitada no chão.",
  },
  cameras: {
    src: cameraCorporal.url,
    width: 1040,
    height: 780,
    credit: "Paulo Pinto/Agência Brasil",
    alt: "Detalhe de uma câmera corporal e de um rádio presos ao colete de um policial.",
  },
} satisfies Record<string, InfographicPhoto>;

export const BRASIL_PHOTOS = {
  fundo: {
    src: policiaisRj.url,
    width: 1024,
    height: 683,
    credit: "Mídia Ninja / Flickr.com",
    alt: "Policiais militares em uniforme, com coletes e brasões da corporação.",
  },
} satisfies Record<string, InfographicPhoto>;
