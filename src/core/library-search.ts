import { parseYear } from './year-index';

export interface IndexEntry {
  title: string;
  topic: string;
  path: string;
  date: string;
  terms: string;
}

export interface LibraryIndex {
  entries: IndexEntry[];
  years: number[];
}

export function normalizeText(text: string) {
  return text.normalize('NFKC').toLowerCase().trim().replace(/[《》]/g, '');
}

export function lookup(index: LibraryIndex, input: string) {
  const query = normalizeText(input);
  const year = parseYear(query);
  const tokens = query.split(/\s+/);
  const matches = query ? index.entries.flatMap(entry => {
    const title = normalizeText(entry.title);
    const text = title + ' ' + entry.terms;
    if (!tokens.every(token => text.includes(token))) return [];
    const score = title === query ? 0 : title.startsWith(query) ? 1 : title.includes(query) ? 2 : 3;
    return [{ entry, score }];
  }).sort((a, b) => a.score - b.score).map(hit => hit.entry) : [];
  return { year: year && index.years.includes(year) ? year : undefined, matches };
}
