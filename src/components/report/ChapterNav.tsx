import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import materia from "@/data/materia.json";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const CHAPTERS = [
  { id: "abertura", label: "Abertura" },
  { id: "capitulos", label: "Memória" },
  { id: "dados", label: "Letalidade" },
  { id: "seguranca", label: "Segurança" },
  { id: "eleicoes", label: "Eleições 2026" },
  { id: "cuidado", label: "Cuidado" },
  { id: "mulheres", label: "Mulheres" },
  { id: "metodologia", label: "Créditos" },
];

export function ChapterNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("abertura");
  const [solid, setSolid] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? (doc.scrollTop / max) * 100 : 0);
      const abertura = document.getElementById("abertura");
      const limite = abertura
        ? abertura.offsetHeight - window.innerHeight * 0.6
        : window.innerHeight * 0.7;
      setSolid(doc.scrollTop > limite);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.2, 0.6] },
    );
    CHAPTERS.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const go = (id: string) => {
    setOpen(false);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
  };

  return (
    <nav
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        solid ? "bg-background/95 backdrop-blur border-b border-border" : "bg-transparent",
      )}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3 sm:px-8">
        <Button variant="ghost"
          onClick={() => go("abertura")}
          className={cn(
            "h-auto min-w-0 justify-start truncate p-0 text-left font-display text-lg font-bold hover:bg-transparent transition-colors",
            solid ? "text-foreground" : "text-primary-foreground",
          )}
        >
          Insubmissas
        </Button>

        <div className="hidden shrink-0 items-center gap-4 xl:flex">
          {CHAPTERS.map((c) => (
            <Button variant="ghost"
              key={c.id}
              onClick={() => go(c.id)}
              className={cn(
                "h-auto p-0 font-kicker text-[13px] uppercase hover:bg-transparent transition-colors",
                solid ? "text-muted-foreground hover:text-primary" : "text-primary-foreground/70 hover:text-primary-foreground",
                active === c.id && (solid ? "text-primary" : "text-primary-foreground"),
              )}
            >
              {c.label}
            </Button>
          ))}
        </div>

        <Button variant="ghost" size="icon"
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir índice de capítulos"
          aria-expanded={open}
          aria-controls="indice-capitulos"
          className={cn(
            "shrink-0 rounded-sm border p-2 xl:hidden",
            solid
              ? "border-border text-foreground"
              : "border-primary-foreground/40 text-primary-foreground",
          )}
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </Button>
      </div>

      {open && (
        <div id="indice-capitulos" className="max-h-[80svh] overflow-y-auto border-t border-border bg-background px-5 pb-5 pt-2 xl:hidden">
          {CHAPTERS.map((c) => (
            <Button variant="ghost"
              key={c.id}
              onClick={() => go(c.id)}
              className={cn(
                "h-auto w-full justify-start whitespace-normal border-b border-border/60 py-3 text-left font-serif text-lg",
                active === c.id ? "text-primary" : "text-foreground",
              )}
            >
              {materia.sections.find((s) => s.id === c.id)?.title ?? c.label}
            </Button>
          ))}
        </div>
      )}

      <div className="h-[2px] w-full bg-transparent">
        <div className="h-full bg-primary transition-[width]" style={{ width: `${progress}%` }} />
      </div>
    </nav>
  );
}
