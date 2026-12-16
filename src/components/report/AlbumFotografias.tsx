import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ReportAlbum } from "@/data/report-albums";
import { photoCredit } from "@/lib/photo-credit";

export function AlbumFotografias({ album }: { album: ReportAlbum }) {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const total = album.photos.length;
  const go = (d: number) => setIndex((i) => Math.min(total - 1, Math.max(0, i + d)));
  const photo = album.photos[index] ?? album.photos[0];
  if (!photo) return <figure className="my-14" aria-label={album.title}>
    <div className="flex aspect-[4/3] flex-col items-center justify-center gap-3 border border-dashed border-border bg-muted/60 text-muted-foreground">
      <ImageIcon className="h-8 w-8" strokeWidth={1} aria-hidden="true" />
      <p className="font-kicker text-xs uppercase">Álbum · fotografias pendentes</p>
    </div>
  </figure>;

  return <div className="my-14">
    {!album.hideTitle && <h3 className="text-center font-display text-2xl leading-snug text-foreground sm:text-3xl">{album.title}</h3>}
    {album.intro && <p className="mx-auto mt-3 mb-8 max-w-xl text-center font-sans text-sm leading-relaxed text-muted-foreground">{album.intro}</p>}
    {!album.intro && !album.hideTitle && <div className="mb-8" />}
    <figure role="group" aria-roledescription="galeria" aria-label={album.title}
    onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}>
    <div className="relative overflow-hidden bg-foreground/95"
      onTouchStart={(e) => { touchX.current = (e.touches[0]?.clientX ?? 0); }}
      onTouchEnd={(e) => { if (touchX.current === null) return; const dx = (e.changedTouches[0]?.clientX ?? 0) - touchX.current; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); touchX.current = null; }}>
      <div className="flex transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `translateX(-${index * 100}%)` }}>
        {album.photos.map((p, i) => <div key={p.src} className="flex aspect-[4/3] w-full shrink-0 items-center justify-center" aria-hidden={i !== index}>
          <img src={p.src} alt={p.alt} width={p.width} height={p.height} loading="lazy" decoding="async" className="h-full w-full object-contain" />
        </div>)}
      </div>
      <Button variant="secondary" size="icon" className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full opacity-90" onClick={() => go(-1)} disabled={index === 0} aria-label="Fotografia anterior"><ChevronLeft /></Button>
      <Button variant="secondary" size="icon" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full opacity-90" onClick={() => go(1)} disabled={index === total - 1} aria-label="Próxima fotografia"><ChevronRight /></Button>
    </div>
    <figcaption className="mt-3 flex flex-col gap-3 font-sans text-xs leading-relaxed text-muted-foreground sm:flex-row sm:items-start sm:justify-between sm:gap-4">
      <span aria-live="polite">
        {photo.caption && <span className="block">{photo.caption}</span>}
        {photo.captionAuthor && <span className="block">{photo.captionAuthor}</span>}
        {photo.credit && <span className="block">{photoCredit(photo.credit)}</span>}
      </span>
      <span className="flex shrink-0 items-center gap-3 self-end sm:self-start">
        <span className="flex gap-1.5">{album.photos.map((p, i) => <Button key={p.src} variant="ghost" size="icon" onClick={() => setIndex(i)} aria-label={`Ver fotografia ${i + 1}`} aria-pressed={i === index} className="h-6 w-5 rounded-none p-0"><span className={`h-1.5 w-5 ${i === index ? "bg-primary" : "bg-border"}`} /></Button>)}</span>
        <span className="font-kicker text-sm tabular-nums text-foreground">{index + 1}/{total}</span>
      </span>
    </figcaption>
  </figure>
  </div>;
}
