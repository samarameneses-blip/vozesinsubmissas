import { GrifoProgressivo } from "./GrifoProgressivo";
import type { ArticleRun } from "@/data/report-presentation";

export type Trecho = ArticleRun;

export function TextoMateria({ runs }: { runs: Trecho[] }) {
  return <>{runs.map((run, index) => {
    let content = <>{run.text}</>;
    if (run.italic) content = <em>{content}</em>;
    if (run.bold) content = <strong className="font-bold text-primary">{content}</strong>;
    if (run.href) content = <a href={run.href} target="_blank" rel="noopener noreferrer" className="break-words text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">{content}</a>;
    if (run.highlight) content = <GrifoProgressivo>{content}</GrifoProgressivo>;
    return <span key={index}>{content}</span>;
  })}</>;
}