export const CHAPTERS = [
  { id: "abertura", label: "Abertura" },
  { id: "capitulos", label: "A reportagem" },
  { id: "vozes", label: "Vozes" },
  { id: "mapa", label: "Mapa" },
  { id: "linha-do-tempo", label: "Linhas do tempo" },
  { id: "caminho", label: "O caminho das famílias" },
  { id: "dados", label: "Dados" },
  { id: "eleicoes", label: "Eleições 2026" },
  { id: "mosaico", label: "Mosaico" },
  { id: "metodologia", label: "Metodologia" },
];

export type Perfil = {
  nome: string;
  papel: string;
  local: string;
  bio: string;
  citacao: string;
  duracao: string;
  iniciais: string;
};

export const PERFIS: Perfil[] = [
  {
    nome: "Dona Marlene Aparecida",
    iniciais: "MA",
    papel: "Mãe de vítima · Fundadora do coletivo de mães",
    local: "Jardim Ferraz, Bauru",
    bio: "Perdeu o filho mais velho em uma abordagem policial em 2016. Desde então percorre delegacias, fóruns e a Corregedoria da Polícia Militar. Foi ela quem começou a anotar em um caderno os nomes de outras mães da região — hoje são 23.",
    citacao:
      "Eu não aprendi a falar em público. Aprendi porque, se eu não falasse, ninguém ia dizer o nome do meu filho.",
    duracao: "4:12",
  },
  {
    nome: "Cleide dos Santos",
    iniciais: "CS",
    papel: "Irmã de vítima · Articuladora do Vozes das Periferias",
    local: "Vila São Paulo, Bauru",
    bio: "Auxiliar de enfermagem, entrou no movimento depois da morte do irmão em 2019. Coordena a linha de acolhimento jurídico e treina moradoras para registrar ocorrências e preservar provas.",
    citacao:
      "A gente aprendeu a fotografar o corpo, a rua, o horário. Porque o boletim de ocorrência nunca conta o que aconteceu ali.",
    duracao: "6:38",
  },
  {
    nome: "Rosângela Muniz",
    iniciais: "RM",
    papel: "Liderança comunitária · Educadora popular",
    local: "Núcleo Presidente Geisel, Bauru",
    bio: "Fundou uma biblioteca comunitária em 2011 e passou a documentar abordagens abusivas contra adolescentes do bairro. Hoje forma jovens em rodas de conversa sobre direitos e violência de Estado.",
    citacao:
      "Segurança, pra mim, é meu neto ir pra escola e voltar. Só isso. E isso ainda é pedir muito.",
    duracao: "5:04",
  },
  {
    nome: "Vanda Ribeiro",
    iniciais: "VR",
    papel: "Advogada popular · Assessoria jurídica do movimento",
    local: "Bauru / Região Centro-Oeste Paulista",
    bio: "Atua há doze anos em casos de letalidade policial no interior paulista. Acompanha 14 processos abertos por famílias de Bauru, dos quais apenas dois chegaram à fase de denúncia.",
    citacao:
      "No interior, a família enfrenta o inquérito e a vizinhança. O silêncio é uma segunda violência.",
    duracao: "7:21",
  },
];

export type MarcoMapa = {
  id: string;
  nome: string;
  curto: string;
  x: number;
  y: number;
  mortes: number;
  taxa: number;
  populacao: string;
  nota: string;
  destaque?: boolean;
};

export const REGIOES: MarcoMapa[] = [
  {
    id: "rmsp",
    curto: "Metropolitana",
    nome: "Região Metropolitana de SP",
    x: 70,
    y: 68,
    mortes: 421,
    taxa: 1.9,
    populacao: "21,7 milhões",
    nota: "Concentra a maior parte das mortes decorrentes de intervenção policial no estado, mas a taxa por 100 mil habitantes já não é a mais alta.",
  },
  {
    id: "baixada",
    curto: "Baixada",
    nome: "Baixada Santista",
    x: 74,
    y: 82,
    mortes: 138,
    taxa: 7.4,
    populacao: "1,9 milhão",
    nota: "Operações de choque a partir de 2023 elevaram os índices e tornaram a região o epicentro do debate sobre controle da atividade policial.",
  },
  {
    id: "campinas",
    curto: "Campinas",
    nome: "Campinas e região",
    x: 55,
    y: 60,
    mortes: 96,
    taxa: 3.1,
    populacao: "3,3 milhões",
    nota: "Crescimento de registros em bairros periféricos, com forte subnotificação de abordagens sem letalidade.",
  },
  {
    id: "bauru",
    curto: "Bauru",
    nome: "Bauru e Centro-Oeste Paulista",
    x: 38,
    y: 47,
    mortes: 31,
    taxa: 4.6,
    populacao: "1,1 milhão",
    nota: "Estudo de caso desta reportagem. Números absolutos baixos escondem uma taxa acima da média estadual e quase nenhuma cobertura de imprensa ou assistência às famílias.",
    destaque: true,
  },
  {
    id: "ribeirao",
    curto: "Ribeirão",
    nome: "Ribeirão Preto e região",
    x: 34,
    y: 27,
    mortes: 44,
    taxa: 3.3,
    populacao: "1,7 milhão",
    nota: "Segunda maior taxa do interior; famílias relatam distância de mais de 100 km até a Defensoria mais próxima.",
  },
  {
    id: "presidente",
    curto: "Prudente",
    nome: "Presidente Prudente e Oeste",
    x: 16,
    y: 52,
    mortes: 18,
    taxa: 2.4,
    populacao: "0,9 milhão",
    nota: "Poucos registros e ausência de ouvidoria itinerante; casos costumam ser arquivados na fase de inquérito.",
  },
  {
    id: "vale",
    curto: "Vale",
    nome: "Vale do Paraíba",
    x: 86,
    y: 56,
    mortes: 37,
    taxa: 2.6,
    populacao: "2,5 milhões",
    nota: "Concentração em cidades médias, com forte presença de câmeras corporais a partir de 2021.",
  },
];

export const LINHA_HISTORICA = [
  {
    ano: "1988",
    titulo: "Constituição Federal",
    texto:
      "A Constituição estabelece a segurança pública como dever do Estado e direito de todos, mas mantém a estrutura militarizada das polícias estaduais herdada da ditadura.",
    eixo: "Jurídico",
  },
  {
    ano: "1992",
    titulo: "Massacre do Carandiru",
    texto:
      "A morte de 111 presos por policiais militares em São Paulo torna-se marco simbólico do debate sobre letalidade policial no país. Nenhuma condenação foi cumprida integralmente.",
    eixo: "Violência institucional",
  },
  {
    ano: "1997",
    titulo: "Lei de Tortura",
    texto:
      "A Lei 9.455 tipifica a tortura como crime, criando base legal — pouco acionada — para responsabilizar agentes públicos.",
    eixo: "Jurídico",
  },
  {
    ano: "2006",
    titulo: "Crimes de Maio",
    texto:
      "Mais de 500 mortes em uma semana em São Paulo. Mães e familiares se organizam no Movimento Mães de Maio, que inaugura a articulação nacional de mulheres contra a violência de Estado.",
    eixo: "Organização de mulheres",
  },
  {
    ano: "2013",
    titulo: "Sistema Nacional de Informações de Segurança Pública",
    texto:
      "A padronização de dados começa a permitir comparações entre estados, ainda que a categoria 'morte por intervenção de agente do Estado' siga sendo preenchida de forma desigual.",
    eixo: "Dados",
  },
  {
    ano: "2019",
    titulo: "ADPF das Favelas",
    texto:
      "O Supremo Tribunal Federal é acionado para limitar operações policiais no Rio de Janeiro. A decisão cria parâmetros — perícia obrigatória, câmeras, plano de redução — que passam a ser cobrados em outros estados.",
    eixo: "Jurídico",
  },
  {
    ano: "2021",
    titulo: "Câmeras corporais em São Paulo",
    texto:
      "O programa Olho Vivo instala câmeras em batalhões da PM paulista. Estudos apontam queda expressiva de mortes nas unidades equipadas.",
    eixo: "Política pública",
  },
  {
    ano: "2024",
    titulo: "Recuo no uso das câmeras",
    texto:
      "Mudanças no protocolo de gravação contínua e a expansão de operações de choque na Baixada Santista reabrem a disputa sobre controle externo da polícia.",
    eixo: "Política pública",
  },
  {
    ano: "2026",
    titulo: "Eleições e a disputa pela segurança",
    texto:
      "Segurança pública desponta como tema central da campanha estadual, com propostas divergentes sobre câmeras, corregedoria autônoma e amparo a famílias de vítimas.",
    eixo: "Disputa política",
  },
];

export const LINHA_BAURU = [
  {
    ano: "2016",
    titulo: "A primeira reunião",
    texto:
      "Depois da morte do filho de Dona Marlene no Jardim Ferraz, cinco mulheres se encontram na sala de uma casa para trocar informações sobre inquéritos. Nenhuma delas conhecia a Defensoria Pública.",
  },
  {
    ano: "2018",
    titulo: "O caderno das mães",
    texto:
      "O grupo passa a registrar em um caderno data, local, viatura e nome de testemunhas de cada caso. O documento se tornaria a base de dados mais completa sobre letalidade policial na cidade.",
  },
  {
    ano: "2019",
    titulo: "Nasce o Vozes das Periferias",
    texto:
      "A articulação ganha nome e passa a reunir moradoras de sete bairros. A primeira ação pública é uma audiência na Câmara Municipal, com plenário lotado.",
  },
  {
    ano: "2020",
    titulo: "Pandemia e abordagens",
    texto:
      "Com o isolamento, o movimento migra para grupos de mensagens e cria um plantão de acolhimento por telefone. Os registros de abordagens abusivas contra adolescentes dobram no período.",
  },
  {
    ano: "2022",
    titulo: "Primeira denúncia aceita",
    texto:
      "Um dos casos acompanhados pelo grupo chega à fase de denúncia no Ministério Público — seis anos após a morte. É o primeiro da série a superar o arquivamento.",
  },
  {
    ano: "2024",
    titulo: "Formação de jovens",
    texto:
      "O movimento passa a formar adolescentes em rodas sobre direitos em abordagens. Mais de 300 jovens participam em dois anos.",
  },
  {
    ano: "2025",
    titulo: "Mapeamento próprio",
    texto:
      "As mulheres publicam o primeiro relatório independente de letalidade policial no Centro-Oeste Paulista, cruzando o caderno com dados oficiais da Secretaria de Segurança Pública.",
  },
];

export const CAMINHO_FAMILIAS = [
  {
    etapa: "01",
    titulo: "A notícia",
    texto:
      "A família é avisada por vizinhos ou pela imprensa, raramente por comunicação oficial. Em 9 dos 14 casos acompanhados, ninguém do Estado ligou.",
    lacuna: "Não existe protocolo de comunicação às famílias.",
  },
  {
    etapa: "02",
    titulo: "O IML",
    texto:
      "O reconhecimento do corpo acontece sem acompanhamento psicológico. O laudo pode demorar meses e costuma ser entregue sem explicação técnica.",
    lacuna: "Sem apoio psicossocial nem tradução do laudo pericial.",
  },
  {
    etapa: "03",
    titulo: "O boletim de ocorrência",
    texto:
      "O registro é feito pelos próprios policiais envolvidos, geralmente como 'resistência seguida de morte'. A versão da família entra depois — se entrar.",
    lacuna: "A primeira narrativa oficial é escrita pela parte investigada.",
  },
  {
    etapa: "04",
    titulo: "O inquérito",
    texto:
      "A investigação corre na Corregedoria e na Polícia Civil. Sem advogado, a família não é intimada e não sabe o número do processo.",
    lacuna: "Assistência jurídica gratuita não é oferecida de ofício.",
  },
  {
    etapa: "05",
    titulo: "O silêncio",
    texto:
      "Entre um despacho e outro passam-se meses. Muitas famílias descobrem o arquivamento por conta própria, anos depois.",
    lacuna: "Nenhum canal ativo informa o andamento do caso.",
  },
  {
    etapa: "06",
    titulo: "A organização",
    texto:
      "É nesse vazio que entram as mulheres do movimento: elas explicam prazos, acompanham audiências, arrecadam dinheiro para transporte e seguram a mão de quem chega.",
    lacuna: "O que deveria ser política pública vira trabalho voluntário.",
  },
];

export const DADOS_RACA = [
  { nome: "Negros (pretos e pardos)", valor: 78 },
  { nome: "Brancos", valor: 20 },
  { nome: "Outros / não informado", valor: 2 },
];

export const DADOS_IDADE = [
  { faixa: "12–17", valor: 9 },
  { faixa: "18–24", valor: 41 },
  { faixa: "25–29", valor: 24 },
  { faixa: "30–39", valor: 18 },
  { faixa: "40+", valor: 8 },
];

export const DADOS_SERIE = [
  { ano: "2019", estado: 868, interior: 194 },
  { ano: "2020", estado: 814, interior: 181 },
  { ano: "2021", estado: 622, interior: 152 },
  { ano: "2022", estado: 578, interior: 149 },
  { ano: "2023", estado: 587, interior: 163 },
  { ano: "2024", estado: 812, interior: 208 },
  { ano: "2025", estado: 785, interior: 221 },
];

export type Candidato = {
  id: string;
  nome: string;
  legenda: string;
  eixo: "Endurecimento" | "Reforma" | "Prevenção";
  resumo: string;
  propostas: Record<string, { texto: string; posicao: "favorável" | "contrário" | "parcial" }>;
};

export const TEMAS_ELEICOES = [
  { id: "cameras", label: "Câmeras corporais" },
  { id: "corregedoria", label: "Controle externo da polícia" },
  { id: "amparo", label: "Amparo a familiares" },
  { id: "letalidade", label: "Meta de redução da letalidade" },
  { id: "prevencao", label: "Prevenção e território" },
];

export const CANDIDATOS: Candidato[] = [
  {
    id: "a",
    nome: "Candidata A",
    legenda: "Coligação de centro-esquerda",
    eixo: "Reforma",
    resumo:
      "Defende controle externo da atividade policial e criação de política estadual de amparo a familiares de vítimas.",
    propostas: {
      cameras: {
        texto: "Gravação contínua obrigatória em todos os batalhões, com auditoria independente das imagens.",
        posicao: "favorável",
      },
      corregedoria: {
        texto: "Corregedoria com orçamento próprio e ouvidoria eleita por indicação da sociedade civil.",
        posicao: "favorável",
      },
      amparo: {
        texto: "Programa estadual com auxílio financeiro, acompanhamento psicológico e defensor designado de ofício.",
        posicao: "favorável",
      },
      letalidade: {
        texto: "Meta pública de redução de 50% em quatro anos, com relatórios trimestrais.",
        posicao: "favorável",
      },
      prevencao: {
        texto: "Investimento em centros de juventude nas 30 regiões com maior letalidade.",
        posicao: "favorável",
      },
    },
  },
  {
    id: "b",
    nome: "Candidato B",
    legenda: "Coligação de centro-direita",
    eixo: "Endurecimento",
    resumo:
      "Prioriza expansão do efetivo e operações de saturação; trata controle externo como risco à atividade policial.",
    propostas: {
      cameras: {
        texto: "Manutenção das câmeras com acionamento por decisão do comando da operação.",
        posicao: "parcial",
      },
      corregedoria: {
        texto: "Contrário à ouvidoria externa; defende que a apuração siga interna à corporação.",
        posicao: "contrário",
      },
      amparo: {
        texto: "Não apresenta proposta específica para famílias de vítimas de intervenção policial.",
        posicao: "contrário",
      },
      letalidade: {
        texto: "Rejeita metas de redução, que classifica como amarras à ação policial.",
        posicao: "contrário",
      },
      prevencao: {
        texto: "Programas de esporte em parceria com a PM em bairros periféricos.",
        posicao: "parcial",
      },
    },
  },
  {
    id: "c",
    nome: "Candidata C",
    legenda: "Coligação de esquerda",
    eixo: "Prevenção",
    resumo:
      "Propõe desmilitarização gradual, política de redução de danos e protagonismo comunitário na gestão da segurança.",
    propostas: {
      cameras: {
        texto: "Gravação contínua e acesso garantido às imagens pela família em até 72 horas.",
        posicao: "favorável",
      },
      corregedoria: {
        texto: "Órgão de controle externo autônomo, com participação de familiares de vítimas.",
        posicao: "favorável",
      },
      amparo: {
        texto: "Reparação estatal automática e reconhecimento das mães como sujeitas de política pública.",
        posicao: "favorável",
      },
      letalidade: {
        texto: "Meta de redução de 70% e proibição de operações com uso de helicóptero em área residencial.",
        posicao: "favorável",
      },
      prevencao: {
        texto: "Orçamento participativo de segurança comunitária, gerido com conselhos de moradoras.",
        posicao: "favorável",
      },
    },
  },
  {
    id: "d",
    nome: "Candidato D",
    legenda: "Coligação conservadora",
    eixo: "Endurecimento",
    resumo:
      "Defende excludente de ilicitude ampliada e fim de restrições operacionais; sem propostas para familiares.",
    propostas: {
      cameras: {
        texto: "Propõe rever o programa de câmeras, alegando custo e insegurança jurídica para o policial.",
        posicao: "contrário",
      },
      corregedoria: {
        texto: "Contrário a qualquer instância de controle externo.",
        posicao: "contrário",
      },
      amparo: {
        texto: "Programa de apoio restrito a famílias de policiais mortos em serviço.",
        posicao: "parcial",
      },
      letalidade: {
        texto: "Não trata a letalidade policial como indicador a ser reduzido.",
        posicao: "contrário",
      },
      prevencao: {
        texto: "Foco em ampliação do efetivo e videomonitoramento urbano.",
        posicao: "parcial",
      },
    },
  },
];

export const MOSAICO = [
  {
    texto: "Segurança é poder deixar a porta aberta no calor sem medo de quem vai entrar — nem bandido, nem viatura.",
    autora: "Neide, 62 anos",
    contexto: "Costureira, Jardim Ferraz",
  },
  {
    texto: "É o meu filho atender o telefone quando eu ligo.",
    autora: "Sandra, 44 anos",
    contexto: "Diarista, Vila São Paulo",
  },
  {
    texto: "Segurança seria ter creche, iluminação e ponto de ônibus. Não é polícia, é chegar em casa.",
    autora: "Talita, 27 anos",
    contexto: "Estudante de pedagogia",
  },
  {
    texto: "Pra mim é ser ouvida na delegacia sem ter que levar um advogado junto.",
    autora: "Elza, 51 anos",
    contexto: "Auxiliar de limpeza",
  },
  {
    texto: "É andar de moto com meu namorado e não sermos parados três vezes na mesma rua.",
    autora: "Bia, 22 anos",
    contexto: "Atendente, Núcleo Geisel",
  },
  {
    texto: "Segurança é o Estado me procurar antes de eu ter que procurar o Estado.",
    autora: "Dona Marlene, 58 anos",
    contexto: "Mãe de vítima",
  },
  {
    texto: "É meu neto brincar na rua até as sete da noite como eu brincava.",
    autora: "Rosângela, 55 anos",
    contexto: "Educadora popular",
  },
  {
    texto: "É não precisar decorar o número do batalhão pra saber a quem reclamar.",
    autora: "Josefa, 39 anos",
    contexto: "Comerciante",
  },
  {
    texto: "Segurança é quando a dor de uma mãe da periferia vira notícia igual à dor das outras.",
    autora: "Cleide, 36 anos",
    contexto: "Vozes das Periferias",
  },
];
