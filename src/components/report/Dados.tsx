import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DADOS_IDADE, DADOS_RACA, DADOS_SERIE } from "@/data/reportagem";

const axis = { fontFamily: "var(--font-sans)", fontSize: 12, fill: "var(--color-muted-foreground)" };

function Bloco({
  titulo,
  fonte,
  children,
}: {
  titulo: string;
  fonte: string;
  children: React.ReactNode;
}) {
  return (
    <article className="border border-border bg-card p-6 shadow-[var(--shadow-card)]">
      <h3 className="font-display text-xl font-bold">{titulo}</h3>
      <div className="mt-5 h-64 w-full">{children}</div>
      <p className="mt-4 font-sans text-xs text-muted-foreground">{fonte}</p>
    </article>
  );
}

export function Dados() {
  return (
    <section id="dados" className="border-y border-border bg-secondary px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="kicker">Dados</p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
          Quem morre, onde e desde quando
        </h2>
        <p className="mt-4 max-w-2xl font-serif text-lg leading-relaxed text-ink-soft">
          O perfil das vítimas de intervenção policial em São Paulo se repete há uma década: homens
          negros, jovens, moradores de bairros periféricos.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Bloco
            titulo="Raça e cor das vítimas (%)"
            fonte="Fonte: Secretaria de Segurança Pública de SP e Fórum Brasileiro de Segurança Pública, série 2019–2025."
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DADOS_RACA} layout="vertical" margin={{ left: 8, right: 24 }}>
                <CartesianGrid horizontal={false} stroke="var(--color-border)" />
                <XAxis type="number" domain={[0, 100]} tick={axis} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="nome" width={150} tick={axis} axisLine={false} tickLine={false} />
                <Tooltip
                  cursor={{ fill: "var(--color-muted)" }}
                  contentStyle={{
                    background: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    fontFamily: "var(--font-sans)",
                  }}
                />
                <Bar dataKey="valor" name="% das vítimas" radius={[0, 2, 2, 0]}>
                  {DADOS_RACA.map((_, i) => (
                    <Cell key={i} fill={i === 0 ? "var(--color-chart-1)" : "var(--color-chart-3)"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Bloco>

          <Bloco
            titulo="Faixa etária das vítimas (%)"
            fonte="Fonte: compilação da reportagem a partir de boletins de ocorrência e dados estaduais."
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DADOS_IDADE} margin={{ left: -12, right: 8 }}>
                <CartesianGrid vertical={false} stroke="var(--color-border)" />
                <XAxis dataKey="faixa" tick={axis} axisLine={false} tickLine={false} />
                <YAxis tick={axis} axisLine={false} tickLine={false} />
                <Tooltip
                  cursor={{ fill: "var(--color-muted)" }}
                  contentStyle={{
                    background: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    fontFamily: "var(--font-sans)",
                  }}
                />
                <Bar dataKey="valor" name="% das vítimas" fill="var(--color-chart-2)" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Bloco>

          <div className="lg:col-span-2">
            <Bloco
              titulo="Mortes decorrentes de intervenção policial: estado e interior"
              fonte="Fonte: Secretaria de Segurança Pública de SP. Interior inclui todas as regiões fora da Grande São Paulo e Baixada Santista."
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={DADOS_SERIE} margin={{ left: -12, right: 12 }}>
                  <CartesianGrid vertical={false} stroke="var(--color-border)" />
                  <XAxis dataKey="ano" tick={axis} axisLine={false} tickLine={false} />
                  <YAxis tick={axis} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: "var(--color-card)",
                      border: "1px solid var(--color-border)",
                      fontFamily: "var(--font-sans)",
                    }}
                  />
                  <Legend wrapperStyle={{ fontFamily: "var(--font-sans)", fontSize: 12 }} />
                  <Line
                    type="monotone"
                    dataKey="estado"
                    name="Estado de SP"
                    stroke="var(--color-chart-1)"
                    strokeWidth={2.5}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="interior"
                    name="Interior paulista"
                    stroke="var(--color-chart-2)"
                    strokeWidth={2.5}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Bloco>
          </div>
        </div>
      </div>
    </section>
  );
}
