import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useOnceInView } from "@/hooks/use-once-in-view";
import {
  ELECTION_AXES, ELECTION_INTRO, ELECTION_OFFICES,
  candidatesForOffice, electionProposalRuns, type ElectionOffice,
} from "@/data/elections-presentation";
import urna from "@/assets/eleicoes/urna-eleicoes.png.asset.json";
import mao from "@/assets/eleicoes/urna-mao.png.asset.json";
import urnaSemMao from "@/assets/eleicoes/urna-sem-mao.png";
import { TextoMateria } from "./TextoMateria";

export function ComparadorMateria() {
  const [theme, setTheme] = useState(0);
  const [office, setOffice] = useState<ElectionOffice>("todos");
  const { ref, entered } = useOnceInView<HTMLDivElement>();
  const selected = ELECTION_AXES[theme];
  if (!selected) return null;
  const axis = selected[0]?.[0] ?? "";
  const candidates = candidatesForOffice(office);
  return <section id="comparacao-eleitoral" className="election-story my-12" aria-labelledby="comparison-title">
    <div ref={ref} className="election-opening" data-entered={entered}>
      <div className="election-art" role="img" aria-label="Urna eletrônica com mão ilustrada junto ao botão CONFIRMA">
        <img className="election-original" src={urna.url} alt="" width={1920} height={1080} loading="lazy" />
        <img className="election-clean" src={urnaSemMao} alt="" width={1920} height={1080} loading="lazy" />
        <img className="election-hand" src={mao.url} alt="" width={1920} height={1080} loading="lazy" />
      </div>
      <header className="election-intro">
        <p className="election-kicker">Eleições 2026</p>
        <h3 id="comparison-title">Comparação das propostas para a segurança pública</h3>
        <p className="election-deck">{ELECTION_INTRO}</p>
        <label className="election-axis-label" htmlFor="election-axis">Eixos de comparação</label>
        <select id="election-axis" aria-label="Eixo" value={theme} onChange={(event) => setTheme(Number(event.target.value))}>
          {ELECTION_AXES.map((row, index) => <option key={row[0]?.[0]} value={index}>{row[0]?.[0]}</option>)}
        </select>
      </header>
    </div>
    <div className="election-comparison">
      <div className="election-filter" role="group" aria-label="Disputa">
        {([{ id: "todos", label: "Todas" }, ...ELECTION_OFFICES] as const).map((item) => <Button key={item.id} variant="ghost" className="election-control" aria-pressed={office === item.id} onClick={() => setOffice(item.id)}>{item.label}</Button>)}
      </div>
      <div className="election-axis-heading">
        <h4 aria-live="polite">{axis}</h4>
        <div className="election-axis-nav">
          <Button variant="ghost" size="icon" className="election-control" disabled={theme === 0} onClick={() => setTheme((value) => value - 1)} aria-label="Eixo anterior"><ArrowLeft /></Button>
          <span>{theme + 1} / {ELECTION_AXES.length}</span>
          <Button variant="ghost" size="icon" className="election-control" disabled={theme === ELECTION_AXES.length - 1} onClick={() => setTheme((value) => value + 1)} aria-label="Próximo eixo"><ArrowRight /></Button>
        </div>
      </div>
      {ELECTION_OFFICES.filter((group) => office === "todos" || office === group.id).map((group) => <section className="election-office" key={group.id} aria-labelledby={`office-${group.id}`}>
        <h5 id={`office-${group.id}`}>{group.label}</h5>
        <div className="election-candidates">
          {candidates.filter((candidate) => candidate.office === group.id).map((candidate) => {
            const cell = selected[candidate.column] ?? [];
            return <article key={candidate.id} className="election-candidate" data-candidate={candidate.id}>
              <header>
                <img src={candidate.portrait} alt={`Retrato de ${candidate.name}`} width={80} height={80} loading="lazy" />
                <h6>{candidate.name}</h6>
              </header>
              <p className="election-proposal"><TextoMateria runs={electionProposalRuns(axis, candidate.id, cell[0] ?? "")} /></p>
            </article>;
          })}
        </div>
      </section>)}
    </div>
  </section>;
}