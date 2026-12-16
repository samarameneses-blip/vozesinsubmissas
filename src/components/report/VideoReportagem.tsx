import { ExternalLink, Play } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const VIDEO_URL = "https://www.youtube.com/watch?v=U-kEQWCRaBQ";
const UOL_URL = "https://noticias.uol.com.br/cotidiano/ultimas-noticias/2024/10/20/acao-policial-velorio-em-bauru.htm";

export function VideoReportagem() {
  const [playing, setPlaying] = useState(false);
  return <figure className="my-12">
    <div className="aspect-video w-full overflow-hidden bg-abertura-fundo text-primary-foreground">
      {playing ? <iframe src="https://www.youtube-nocookie.com/embed/U-kEQWCRaBQ?autoplay=1&rel=0" title="Familiares de jovens mortos pela PM são agredidos durante velório em Bauru — UOL" className="h-full w-full border-0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /> : <div className="flex h-full flex-col items-center justify-center gap-4 px-5 text-center">
        <Button variant="outline" size="icon" className="h-16 w-16 rounded-full border-primary-foreground/60 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground" onClick={() => setPlaying(true)} aria-label="Reproduzir vídeo do UOL"><Play className="size-6" /></Button>
        <p className="max-w-md font-display text-lg sm:text-2xl">Familiares de jovens mortos pela PM são agredidos durante velório em Bauru</p>
      </div>}
    </div>
    <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 font-sans text-xs text-muted-foreground">
      <span>Vídeo: <a href={UOL_URL} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">UOL</a></span>
      <a href={VIDEO_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary underline underline-offset-4">YouTube <ExternalLink className="size-3" aria-hidden="true" /></a>
    </figcaption>
  </figure>;
}