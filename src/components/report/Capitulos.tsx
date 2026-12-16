import docsImg from "@/assets/capitulo-documentos.jpg";
import vozesImg from "@/assets/vozes-periferias.jpg";

function PullQuote({ children, autora }: { children: string; autora: string }) {
  return (
    <figure className="my-10 border-l-4 border-primary pl-6">
      <blockquote className="font-display text-2xl italic leading-snug text-foreground sm:text-3xl">
        “{children}”
      </blockquote>
      <figcaption className="mt-3 font-kicker text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
        {autora}
      </figcaption>
    </figure>
  );
}

function CaixaContexto({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <aside className="my-10 border border-border bg-muted/60 p-6">
      <p className="kicker">Contexto</p>
      <h3 className="mt-2 font-display text-xl font-bold">{titulo}</h3>
      <div className="mt-3 font-serif text-[1.0625rem] leading-relaxed text-ink-soft">{children}</div>
    </aside>
  );
}

export function Capitulos() {
  return (
    <section id="capitulos" className="paper-grain bg-background px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <p className="kicker">Capítulo 1</p>
        <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
          O caderno que virou banco de dados
        </h2>

        <p className="mt-6 border-y border-border py-5 font-serif text-xl italic leading-relaxed text-ink-soft">
          Em uma cidade de 380 mil habitantes no centro-oeste paulista, um caderno de capa dura
          comprado em papelaria guarda o registro mais completo das mortes provocadas por policiais
          nos últimos dez anos. Não é do Estado. É de uma costureira de 58 anos.
        </p>

        <div className="prose-report mt-10">
          <p>
            Dona Marlene Aparecida começou a escrever em 2016, três semanas depois de enterrar o filho
            mais velho. Anotou o nome, a data, a rua, o horário e o número da viatura. Depois anotou o
            nome de outra mãe que conheceu na fila do Instituto Médico Legal. E de outra. Quando o
            caderno chegou à décima linha, ela percebeu que estava fazendo o que nenhuma instituição de
            Bauru fazia: contando.
          </p>
          <p>
            A reportagem acompanhou por catorze meses o cotidiano de quatro mulheres — mães, irmãs e
            lideranças comunitárias — que sustentam em Bauru o enfrentamento à violência policial. São
            elas que explicam prazos processuais, acompanham audiências, arrecadam dinheiro para
            passagem de ônibus até o fórum e conhecem, de cor, o ramal da Corregedoria da Polícia
            Militar.
          </p>
          <p>
            Nos números oficiais, o interior paulista aparece como território pacífico. A leitura muda
            quando se olha a taxa por 100 mil habitantes: a região de Bauru registra 4,6 mortes
            decorrentes de intervenção policial a cada 100 mil moradores, acima da média do estado. O
            que não existe é a estrutura de acolhimento que grandes centros construíram — nem
            defensoria especializada, nem ouvidoria itinerante, nem cobertura sistemática de imprensa.
          </p>
        </div>

        <PullQuote autora="Dona Marlene Aparecida, fundadora do coletivo de mães">
          Eu não aprendi a falar em público. Aprendi porque, se eu não falasse, ninguém ia dizer o nome
          do meu filho.
        </PullQuote>

        <figure className="my-12">
          <img
            src={docsImg}
            alt="Mãos de uma mulher segurando documentos processuais e um porta-retrato"
            width={1600}
            height={1008}
            loading="lazy"
            className="w-full"
          />
          <figcaption className="mt-3 font-sans text-sm text-muted-foreground">
            Pastas de inquérito acumuladas por uma família que aguarda desfecho há nove anos. As
            imagens desta reportagem preservam a identidade das entrevistadas.
          </figcaption>
        </figure>

        <CaixaContexto titulo="Como o Estado classifica essas mortes">
          <p>
            No Brasil, mortes causadas por agentes de segurança são registradas como “morte decorrente
            de intervenção policial”. O boletim é redigido, na maior parte dos casos, pelos próprios
            policiais envolvidos, sob a tese de resistência seguida de morte. A versão da família entra
            no inquérito depois — quando entra. Não há norma que obrigue a comunicação oficial aos
            parentes nem a designação automática de assistência jurídica.
          </p>
        </CaixaContexto>

        <p className="kicker mt-16">Capítulo 2</p>
        <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
          O que o Estado deixou de fazer, elas fizeram
        </h2>

        <div className="prose-report mt-8">
          <p>
            O Vozes das Periferias nasceu em 2019, quando o grupo informal de mães decidiu se nomear.
            Hoje reúne moradoras de sete bairros, mantém um plantão telefônico de acolhimento e uma
            linha de formação para adolescentes sobre direitos em abordagens policiais. Não recebe
            recurso público. Funciona com rifa, vaquinha e o carro emprestado de uma vizinha.
          </p>
          <p>
            O trabalho é técnico e é afetivo ao mesmo tempo. As mulheres aprenderam a fotografar a cena,
            a pedir cópia do laudo, a identificar o número do inquérito no sistema do tribunal. Também
            aprenderam a chegar à casa de uma mãe recém-enlutada com marmita e com a informação de que
            ela tem direito a um defensor público.
          </p>
          <p>
            Em catorze casos acompanhados pela assessoria jurídica do movimento, apenas dois chegaram à
            fase de denúncia. Nenhum resultou em condenação. Ainda assim, todas as famílias
            entrevistadas apontaram o mesmo ganho concreto: deixaram de estar sozinhas.
          </p>
        </div>

        <PullQuote autora="Cleide dos Santos, articuladora do Vozes das Periferias">
          A gente aprendeu a fotografar o corpo, a rua, o horário. Porque o boletim de ocorrência nunca
          conta o que aconteceu ali.
        </PullQuote>

        <figure className="my-12">
          <img
            src={vozesImg}
            alt="Roda de conversa de mulheres em centro comunitário"
            width={1600}
            height={1008}
            loading="lazy"
            className="w-full"
          />
          <figcaption className="mt-3 font-sans text-sm text-muted-foreground">
            Roda de acolhimento do Vozes das Periferias, realizada quinzenalmente em espaço cedido por
            uma igreja do bairro.
          </figcaption>
        </figure>

        <CaixaContexto titulo="O que dizem as instituições">
          <p>
            Procuradas, a Secretaria de Segurança Pública de São Paulo e a Polícia Militar informaram
            que todas as ocorrências com resultado morte são apuradas em inquérito policial militar e
            acompanhadas pela Corregedoria, e que o estado mantém programa de câmeras corporais em
            unidades operacionais. A Defensoria Pública afirmou que atende famílias mediante procura
            espontânea e que estuda ampliar o atendimento itinerante no interior. O Ministério Público
            não respondeu até a publicação.
          </p>
        </CaixaContexto>
      </div>
    </section>
  );
}
