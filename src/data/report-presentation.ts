export type ArticleRun = { text: string; bold?: boolean; italic?: boolean; href?: string; highlight?: boolean };

export const HIGHLIGHT_SELECTIONS = [
  { id: 1579, phrase: "No fim a polícia veio e tirou a vida dele." },
  { id: 14249, phrase: "Não necessariamente uma polícia que mais mata é uma polícia mais efetiva, é uma polícia que produz mais segurança." },
  { id: 24671, phrase: "Hoje é raro eu ir trabalhar, eu vivo mais à base de remédio, trancada naquele quarto. Hoje eu não tenho mais vida." },
  { id: 28577, phrase: "Por consequência, o mesmo Estado que viola não acolhe — e, quando acolhe, patologiza, porque a pessoa ganha um diagnóstico." },
  { id: 44349, phrase: "Eles que me devem e muito. Devem a vida do meu filho." },
  { id: 45631, phrase: "Ali representa que a memória deles vai continuar viva." },
  { id: 47290, phrase: "“A luta é para sempre, não pode parar”" },
  { id: 11778, phrase: "A segurança pública é um direito social. E esse direito social deve ser baseado a partir de uma série de pilares, não só a partir da ação policial." },
  { id: 13382, phrase: "Se as políticas públicas continuam vendo que a ação para uma produção de segurança deve ser feita com o aumento de armamentos letais e maior investimento em recursos para a criação de um conflito armado, isso tende a pautar um modo como essa polícia vai atuar perante a sociedade." },
  { id: 24164, phrase: "Ele era bem família, esse era o Luizinho: família." },
  { id: 27268, phrase: "Eu passei mal, fui para o hospital, onde tive a primeira crise de pânico." },
  { id: 27916, phrase: "Qual é o protocolo que a gente pode criar para que isso não seja reduzido meramente à queixa do sofrimento?”, explica Gouveia." },
  { id: 32223, phrase: "A opressão e a morte desses jovens são consequências diretas do Estado. Eles têm parte nisso, na morte desses jovens." },
  { id: 37167, phrase: "O processo de burocratização do processo jurídico, da busca por memória, reparação e justiça, é uma forma de punição a essas mulheres." },
  { id: 38852, phrase: "Uma coisa que eu aprendi com elas foi que a bala que matou o filho, o irmão, o primo, o sobrinho, o pai, continua girando e vai assassinando a família inteira — no nível simbólico." },
  { id: 40225, phrase: "Eu não vou trazer meu filho de volta, mas vou lutar para fazer justiça por essa morte’”, afirma." },
  { id: 41157, phrase: "É algo diretamente ligado às mulheres serem as responsáveis pelo cuidado e por se sentirem responsáveis pelos filhos." },
  { id: 45090, phrase: "A construção dos coletivos é uma produção de cuidado. Acho que as mulheres vão produzindo o encontro entre si, um processo de mobilização também para produção de cuidado — o que não é novo na realidade brasileira." },
  { id: 2495, phrase: "A investigação sobre as mortes de Luís Silvestre da Silva Neto, de 21 anos, e Guilherme Alves Marques de Oliveira, de 18, foi arquivada em 11 de novembro de 2026." },
  { id: 2495.3, phrase: "A Polícia Civil também identificou câmeras de segurança próximas ao local das mortes, mas o relatório de análise registrou imagens do dia seguinte à ocorrência, e não da data em que os jovens foram mortos." },
  { id: 2495.6, phrase: "As famílias pretendem recorrer da decisão de arquivamento." },
  { id: 6995, phrase: "Em 4 de novembro, os dois foram condenados pela Justiça Militar por lesão corporal leve." },
  { id: 6995, phrase: "três meses e 18 dias de detenção em regime aberto para cada policial." },
  { id: 6995.5, phrase: "apenas Washington e Daniel foram denunciados." },
  { id: 6995.5, phrase: "Nilceia, embora apareça nas imagens da ação policial, não foi incluída entre as vítimas consideradas na denúncia." },
  { id: 47220, phrase: "Para mim, esse prêmio foi muito importante, foi um combustível para a gente continuar lutando em busca de justiça, memória e reparação pelos nossos que se foram, pelos nossos que perdemos." },
  { id: 47240, phrase: "A gente tem que ter muita fé e esperança de que existe, sim, justiça nesse país e ela vai ser feita." },
  { id: 47270, phrase: "O trabalho da organização delas contribui muito para isso, toda a rede de proteção de direitos humanos que atua também." },
] as const;

export const SANDRO_QUOTES = [32223] as const;
/** Quotes from other speakers that take the same display treatment as the mothers' statements. */
export const FEATURED_QUOTES = [47270] as const;
export const CONVENTIONAL_PARAGRAPH = 43835;

export function withSelectedHighlight(id: number, runs: ArticleRun[]): ArticleRun[] {
  const text = runs.map((run) => run.text).join("");
  const haystack = text.toLocaleLowerCase("pt-BR");
  // Match the author's case and punctuation without changing a single source character.
  const ranges = HIGHLIGHT_SELECTIONS.filter((selection) => selection.id === id).flatMap((selection) => {
    const needle = selection.phrase.replace(/\.$/, "").toLocaleLowerCase("pt-BR");
    const start = haystack.indexOf(needle);
    if (start < 0) return [];
    return [{ start, end: start + needle.length + (text[start + needle.length] === "." ? 1 : 0) }];
  });
  if (ranges.length === 0) return runs;
  let offset = 0;
  return runs.flatMap((run) => {
    const runStart = offset;
    offset += run.text.length;
    const runEnd = offset;
    const clamp = (position: number) => Math.max(runStart, Math.min(runEnd, position));
    const cuts = [runStart, runEnd, ...ranges.flatMap((range) => [clamp(range.start), clamp(range.end)])];
    return [...new Set(cuts)].sort((a, b) => a - b).slice(0, -1).map((position, index, all) => {
      const next = all[index + 1] ?? runEnd;
      return { ...run, text: run.text.slice(position - runStart, next - runStart), highlight: ranges.some((range) => position >= range.start && position < range.end) };
    }).filter((part) => part.text.length > 0);
  });
}

/** Slice by source offsets so quotation layout cannot rewrite or drop inline marks. */
export function sliceRuns(runs: ArticleRun[], start: number, end: number): ArticleRun[] {
  let offset = 0;
  return runs.flatMap((run) => {
    const from = offset;
    offset += run.text.length;
    const left = Math.max(start, from);
    const right = Math.min(end, offset);
    return right > left ? [{ ...run, text: run.text.slice(left - from, right - from) }] : [];
  });
}

export function splitQuotation(runs: ArticleRun[]) {
  const text = runs.map((run) => run.text).join("");
  const start = text.indexOf("“");
  const closing = text.indexOf("”", start + 1);
  if (start < 0 || closing < 0) return null;
  const end = closing + 1;
  return { before: sliceRuns(runs, 0, start), quote: sliceRuns(runs, start, end), after: sliceRuns(runs, end, text.length) };
}