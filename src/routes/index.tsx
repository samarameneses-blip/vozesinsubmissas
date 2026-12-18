import { createFileRoute } from "@tanstack/react-router";
import { ChapterNav } from "@/components/report/ChapterNav";
import { AberturaCinematografica } from "@/components/report/AberturaCinematografica";
import { Materia } from "@/components/report/Materia";
import { Metodologia } from "@/components/report/Metodologia";

const TITULO = "Vozes insubmissas — Mulheres por uma segurança pública que proteja";
const DESC =
  "Reportagem de Samara Meneses Brito sobre mulheres, memória e resistência à violência policial, com Maria Aparecida, Nilceia Alves e o Vozes das Periferias, em Bauru.";

// Cartão de compartilhamento (WhatsApp, Telegram, Facebook, LinkedIn, X).
const URL_SITE = "https://vozesinsubmissas.vercel.app/";
const TITULO_COMPARTILHAMENTO = "Vozes Insubmissas";
const DESC_COMPARTILHAMENTO =
  "O protagonismo das mulheres na luta por uma segurança pública que proteja e não mate.";
const IMAGEM_COMPARTILHAMENTO = `${URL_SITE}media/vozes-insubmissas-capa.jpg`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITULO },
      { name: "description", content: DESC },
      { property: "og:title", content: TITULO_COMPARTILHAMENTO },
      { property: "og:description", content: DESC_COMPARTILHAMENTO },
      { property: "og:type", content: "article" },
      { property: "og:url", content: URL_SITE },
      { property: "og:image", content: IMAGEM_COMPARTILHAMENTO },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "675" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITULO_COMPARTILHAMENTO },
      { name: "twitter:description", content: DESC_COMPARTILHAMENTO },
      { name: "twitter:image", content: IMAGEM_COMPARTILHAMENTO },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <ChapterNav />
      <AberturaCinematografica />
      <Materia />
      <Metodologia />
    </main>
  );
}
