import { createFileRoute } from "@tanstack/react-router";
import { ChapterNav } from "@/components/report/ChapterNav";
import { AberturaCinematografica } from "@/components/report/AberturaCinematografica";
import { Materia } from "@/components/report/Materia";
import { Metodologia } from "@/components/report/Metodologia";

const TITULO = "Vozes insubmissas — Mulheres por uma segurança pública que proteja";
const DESC =
  "Reportagem de Samara Meneses Brito sobre mulheres, memória e resistência à violência policial, com Maria Aparecida, Nilceia Alves e o Vozes das Periferias, em Bauru.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITULO },
      { name: "description", content: DESC },
      { property: "og:title", content: TITULO },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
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
