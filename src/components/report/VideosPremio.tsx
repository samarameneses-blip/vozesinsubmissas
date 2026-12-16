import { AWARD_VIDEOS } from "@/data/report-videos";

/** Two real recordings side by side; nothing is fetched or played until the reader presses play. */
export function VideosPremio() {
  return <div className="my-14 grid gap-8 md:grid-cols-2 md:gap-6" role="group" aria-label="Vídeos da cerimônia de premiação">
    {AWARD_VIDEOS.map((video) => <figure key={video.src} className="min-w-0">
      <div className="aspect-video w-full overflow-hidden bg-foreground">
        <video src={video.src} poster={video.poster} controls preload="none" playsInline aria-label={video.label} className="h-full w-full object-contain" />
      </div>
      <figcaption className="mt-3 border-l-2 border-primary pl-3 font-sans text-xs leading-relaxed text-muted-foreground">
        <span className="block text-sm text-foreground">{video.caption}</span>
        {video.note && <span className="mt-1 block">{video.note}</span>}
        <span className="mt-1 block">Vídeo: {video.credit}</span>
      </figcaption>
    </figure>)}
  </div>;
}
