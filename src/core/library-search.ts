import { searchQuery } from './search-query';

export interface IndexEntry {
  title: string;
  topic: string;
  path: string;
  date: string;
  terms: string;
  start: number;
  end?: number;
}

export interface LibraryIndex {
  entries: IndexEntry[];
  years: number[];
}

export function lookup(index: LibraryIndex, input: string) {
  const query = searchQuery(input);
  const matches = index.entries.flatMap(entry => {
    const score = query.score(entry.title, entry.terms, entry.start, entry.end);
    return score < 0 ? [] : [{ entry, score }];
  }).sort((a, b) => a.score - b.score).map(hit => hit.entry);
  const year = query.year && index.years.includes(query.year) ? query.year : undefined;
  return { year, matches };
}
