import { aiCatalog } from '../topics/ai/adapter';
import { programmingLanguages } from '../topics/programming-languages/catalog';
import { chinaHistory } from '../topics/china-history/catalog';
import { writersCatalog } from '../topics/writers/catalog';
import { indexYears } from './year-index';

export const catalogs = [aiCatalog, programmingLanguages, chinaHistory, writersCatalog];
export const byYear = indexYears(catalogs);
export const years = [...byYear.keys()].sort((a, b) => a - b);
export const yearPath = (year: number) => `/years/${year}/`;
