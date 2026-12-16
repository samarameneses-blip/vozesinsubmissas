import { ImageIcon, Video } from "lucide-react";
import materia from "@/data/materia.json";
import { TextoMateria, type Trecho } from "./TextoMateria";
import { Disparos } from "./Disparos";
import { GraficosMateria } from "./GraficosMateria";
import { ComparadorMateria } from "./ComparadorMateria";
import { ViolenciaInstitucional } from "./ViolenciaInstitucional";
import { TituloCapitulo } from "./TituloCapitulo";
import { VideoReportagem } from "./VideoReportagem";
import { CONVENTIONAL_PARAGRAPH, FEATURED_QUOTES, SANDRO_QUOTES, splitQuotation, withSelectedHighlight } from "@/data/report-presentation";
import { photosAfterParagraph, isReplacedPhotoPlaceholder } from "@/data/report-photos";
import { FotografiaMateria } from "./FotografiaMateria";
import { albumsAfterParagraph } from "@/data/report-albums";
import { AlbumFotografias } from "./AlbumFotografias";
import { LinhaDoTempoJustica } from "./LinhaDoTempoJustica";
import { VideosPremio } from "./VideosPremio";

type Bloco = { id: number; kind: string; runs?: Trecho[]; voice?: string; expert?: string; chart?: string };

function EspacoMidia({ video = false }: { video?: boolean }) {
  const Icon = video ? Video : ImageIcon;
  return <figure className="my-12">
    <div className="flex aspect-[16/9] flex-col items-center justify-center gap-4 border border-dashed border-border bg-muted/60 text-muted-foreground" role="img" aria-label={video ? "Vídeo do velório: arquivo ainda não fornecido" : "Espaço reservado para fotografia da reportagem"}>
      <Icon className="h-8 w-8" strokeWidth={1} aria-hidden="true" />
      <p className="font-kicker text-xs uppercase">{video ? "Vídeo · arquivo pendente" : "Fotografia · espaço reservado"}</p>
    </div>
    {video && <figcaption className="mt-3 font-sans text-xs leading-relaxed text-muted-foreground">Velório de Guilherme Alves Marques de Oliveira. Vídeo ainda não fornecido pela autora.</figcaption>}
  </figure>;
}

function BlocoMateria({ block }: { block: Bloco }) {
  if (block.kind === "shots") return <Disparos />;
  if (block.kind === "video") return <VideoReportagem />;
  if (block.kind === "timeline") return <LinhaDoTempoJustica />;
  if (block.kind === "award-videos") return <VideosPremio />;
  if (block.kind === "photo") return isReplacedPhotoPlaceholder(block.id) ? null : <EspacoMidia />;
  if (block.kind === "chart") return <GraficosMateria chart={block.chart ?? ""} />;
  if (block.kind === "elections") return <ComparadorMateria />;
  if (block.kind === "institutional") return <ViolenciaInstitucional />;
  if (!block.runs) return null;
  const runs = withSelectedHighlight(block.id, block.runs);
  if (block.kind === "related") return <aside className="my-8 border-y border-primary/40 py-5">
    <p className="kicker mb-3">Leia também · Projeto Colabora</p>
    <p className="font-display text-xl leading-relaxed"><TextoMateria runs={block.runs} /></p>
  </aside>;
  if (block.kind === "source") return <p className="my-6 border-l-2 border-border pl-4 font-sans text-xs leading-relaxed text-muted-foreground"><TextoMateria runs={block.runs} /></p>;
  if (block.kind === "response") return <aside className="my-8 border-l-2 border-border bg-muted/50 p-5">
    <p className="kicker mb-3">Resposta institucional</p>
    <p className="font-serif text-lg leading-relaxed"><TextoMateria runs={block.runs} /></p>
  </aside>;
  if (block.kind === "closing") {
    const closing = splitQuotation(runs);
    return <div data-paragraph={block.id} className="mt-20 border-t border-primary/40 pt-14 pb-6 text-center sm:mt-24 sm:pt-20">
      <blockquote className="text-balance font-display text-4xl leading-[1.25] text-foreground sm:text-5xl sm:leading-[1.2]"><TextoMateria runs={closing?.quote ?? runs} /></blockquote>
      {closing && closing.after.length > 0 && <p className="mt-6 font-serif text-xl italic leading-relaxed text-muted-foreground"><TextoMateria runs={[{ text: closing.after.map((run) => run.text).join("").replace(/^,\s*/u, "") }]} /></p>}
    </div>;
  }
  const emphasized = block.id !== CONVENTIONAL_PARAGRAPH && (block.voice === "mother" || SANDRO_QUOTES.some((id) => id === block.id) || FEATURED_QUOTES.some((id) => id === block.id));
  const quotation = emphasized ? splitQuotation(runs) : null;
  if (quotation) return <div data-paragraph={block.id} className="mb-6">
    {quotation.before.length > 0 && <p className="mb-6 font-serif text-xl leading-[1.8]"><TextoMateria runs={quotation.before} /></p>}
    <div className="my-10 border-l-4 border-primary pl-5 sm:pl-7">
      <blockquote className="inline font-display text-2xl leading-relaxed text-foreground"><TextoMateria runs={quotation.quote} /></blockquote>
      {quotation.after.length > 0 && <span className="font-serif text-xl leading-[1.8]"><TextoMateria runs={quotation.after} /></span>}
    </div>
  </div>;
  return <div data-paragraph={block.id} className="mb-6">
    <p className="font-serif text-xl leading-[1.8]"><TextoMateria runs={runs} /></p>
  </div>;
}

export function Materia() {
  return <article>
    {materia.sections.map((section, index) => <section key={section.id} id={section.id} className="scroll-mt-24 border-b border-border bg-background px-5 py-16 sm:px-8 sm:py-20" {...(index === 0 ? { "aria-label": "Início da reportagem" } : { "aria-labelledby": `${section.id}-title` })}>
      {index === 0 ? (
        <div className="mx-auto max-w-3xl">
          <p className="mb-5 text-center font-display text-2xl italic leading-relaxed text-foreground sm:text-3xl">
            O protagonismo das mulheres na luta por uma segurança pública que proteja e não mate.
          </p>
          <p className="mb-14 text-center font-sans text-sm text-muted-foreground">
            Por <span className="font-medium text-foreground">Samara Meneses</span>
          </p>
        </div>
      ) : (
        <TituloCapitulo id={section.id} title={section.title} index={index} />
      )}
      {section.blocks.map((block) => <div key={block.id} className={block.kind === "shots" ? "-mx-5 sm:-mx-8" : block.kind === "award-videos" ? "mx-auto max-w-5xl" : "mx-auto max-w-3xl"}>
        <BlocoMateria block={block} />
        {photosAfterParagraph(block.id).map((photo) => <FotografiaMateria key={photo.src} photo={photo} />)}
        {albumsAfterParagraph(block.id).map((album) => <AlbumFotografias key={album.id} album={album} />)}
      </div>)}
    </section>)}
  </article>;
}