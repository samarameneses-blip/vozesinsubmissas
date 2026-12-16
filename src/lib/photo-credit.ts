/** Preserve supplied authorship, standardizing external reproduction credits once. */
export function photoCredit(credit: string): string {
  const authorship = credit
    .replace(/^Foto:\s*/i, "")
    .replace(/\.?\s*$/u, "")
    .split("/")
    .map((part) => part.trim())
    .filter((part) => part && part.toLocaleLowerCase("pt-BR") !== "reprodução")
    .join("/");
  if (!authorship) return "";
  const isAuthor = /^Samara Meneses(?: Brito)?$/u.test(authorship);
  return `Foto: ${authorship}${isAuthor ? "" : "/Reprodução"}`;
}