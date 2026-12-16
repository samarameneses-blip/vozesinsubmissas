import type { ReportPhoto } from "@/data/report-photos";
import { photoCredit } from "@/lib/photo-credit";

export function FotografiaMateria({ photo }: { photo: ReportPhoto }) {
  return (
    <figure className="report-photo my-12" data-photo-after={photo.afterParagraph}>
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading="lazy"
        decoding="async"
        className="report-photo-image block h-auto w-full"
      />
      <figcaption className="mt-3 font-sans text-xs leading-relaxed text-muted-foreground">
        {photo.caption && <span className="block">{photo.caption}</span>}
        <span className={photo.caption ? "mt-1 block" : "block"}>{photoCredit(photo.credit)}</span>
      </figcaption>
    </figure>
  );
}