import { GraficoLinhasPM } from "./GraficoLinhasPM";
import { InfograficoBauru } from "./InfograficoBauru";
import { InfograficoBrasil } from "./InfograficoBrasil";
import { InfograficoCameras } from "./InfograficoCameras";

export function GraficosMateria({ chart }: { chart: string }) {
  if (chart === "bauru") return <InfograficoBauru />;
  if (chart === "cameras") return <InfograficoCameras />;
  if (chart === "state") return <GraficoLinhasPM />;
  if (chart === "national") return <InfograficoBrasil />;
  return null;
}
