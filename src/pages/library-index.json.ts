import { catalogs, years } from '../core/year-index.server';
import { normalizeText } from '../core/search-query';
import type { LibraryIndex } from '../core/library-search';
import { dateBounds, formatTime } from '../core/time';

export function GET() {
  const index: LibraryIndex = {
    years,
    entries: catalogs.flatMap(({ topic, events, entities, periods }) => {
      const names = new Map([...entities.map(e => [e.id, e.name] as const), ...periods.map(p => [p.id, p.title] as const)]);
      return [...events].sort((a, b) => dateBounds(b.time.start)[0] - dateBounds(a.time.start)[0]).map(event => ({
        title: event.title,
        topic: topic.title,
        path: topic.path + 'events/' + event.id + '/',
        date: formatTime(event.time),
        start: event.time.start.year,
        end: event.time.end?.year,
        terms: normalizeText([topic.title, ...event.tags, ...event.entityIds.map(id => names.get(id)),
          ...event.periodIds.map(id => names.get(id))].join(' ')),
      }));
    }),
  };
  return new Response(JSON.stringify(index), { headers: { 'Content-Type': 'application/json' } });
}
