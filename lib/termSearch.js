export function matchesTermSearch(term, query = "", category = "all") {
  if (category !== "all" && term.category !== category) return false;
  const normalized = String(query).trim().toLowerCase();
  return !normalized || [term.termZh, term.termEn, term.definitionZh, term.definitionEn,
    term.plainZh, term.plainEn, term.exampleZh, term.exampleEn,
    ...term.mistakesZh, ...term.mistakesEn, ...term.related].join(" ").toLowerCase().includes(normalized);
}
