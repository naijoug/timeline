import { parseYear } from './year-index';

export function normalizeText(text: string) {
  // Keep significant punctuation (C++, C#, decimal points and negative years).
  return text.normalize('NFKC').toLowerCase().replace(/[《》]/g, '')
    .replace(/([a-z0-9])[-‐‑–](?=[a-z0-9])/g, '$1').trim();
}

export function searchQuery(input: string) {
  const raw = normalizeText(input);
  const words = raw.split(/\s+/).filter(Boolean);
  const onlyYear = parseYear(raw);
  // A 2 in "GPT 2" is a version. Use an explicit 年 for short years in phrases.
  const token = words.find(word => /^(?:\d{3,4}|(?:公元前?|前|-)\d+年?|\d+年)$/.test(word));
  const year = onlyYear ?? (token ? parseYear(token) : undefined);
  const tokens = onlyYear ? [] : words.filter(word => !year || word !== token);
  const phrase = tokens.join('');
  const literal = words.join('');
  return {
    year: onlyYear,
    score(title: string, terms: string, start: number, end = start) {
      const name = normalizeText(title).replace(/\s+/g, '');
      // A version may contain a year other than its release year (Rust 2024).
      if (phrase && year && name.includes(literal)) return 0;
      if (year && (year < start || year > end)) return -1;
      if (!phrase) return year ? 0 : -1;
      if (name === phrase) return 0;
      if (name.startsWith(phrase)) return 1;
      if (name.includes(phrase)) return 2;
      const text = name + ' ' + terms;
      return tokens.every(word => text.includes(word)) ? 3 : -1;
    },
  };
}
