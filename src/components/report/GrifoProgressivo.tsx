import type { CSSProperties, ReactNode } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export function GrifoProgressivo({ children }: { children: ReactNode }) {
  const { ref, progress } = useScrollReveal<HTMLSpanElement>();
  return <span ref={ref} data-highlight-progress={progress.toFixed(3)} className="grifo-progressivo" style={{ "--grifo": `${progress * 100}%` } as CSSProperties}>{children}</span>;
}