import type { Catalog, TimelineEvent, TimeSpan } from './types';
import { civilYear, dateBounds, yearCoordinate } from './time';

export function parseYear(input: string): number | undefined {
  const match = /^(公元前|前|-|公元)?\s*(\d{1,6})\s*年?$/.exec(input.normalize('NFKC').trim());
  if (!match || Number(match[2]) === 0) return;
  return match[1] && match[1] !== '公元' ? -Number(match[2]) : Number(match[2]);
}

export function yearStatus(time: TimeSpan, year: number) {
  if (time.kind === 'uncertain') return '纪年待考';
  if (time.start.approximate || time.end?.approximate) return '约略纪年';
  if (!time.end || time.end.year === time.start.year) return '当年事件';
  if (year === time.start.year) return '当年开始';
  return year === time.end.year ? '当年结束' : '跨年持续';
}

export function indexYears(catalogs: Catalog[]) {
  const years = new Map<number, Map<string, TimelineEvent[]>>();
  for (const { topic, events } of catalogs) {
    const ordered = [...events].sort((a, b) => dateBounds(a.time.start)[0] - dateBounds(b.time.start)[0]);
    for (const event of ordered) {
      const { start, end = start } = event.time;
      for (let cursor = yearCoordinate(start.year); cursor <= yearCoordinate(end.year); cursor++) {
        const year = civilYear(cursor);
        const byTopic = years.get(year) ?? new Map<string, TimelineEvent[]>();
        const entries = byTopic.get(topic.id) ?? [];
        entries.push(event);
        byTopic.set(topic.id, entries);
        years.set(year, byTopic);
      }
    }
  }
  return years;
}

export function yearRelations(catalog: Catalog, events: TimelineEvent[]) {
  const byId = new Map(events.map(event => [event.id, event]));
  return (catalog.relations ?? []).flatMap(relation => {
    const from = byId.get(relation.fromEventId);
    const to = relation.toEventId && byId.get(relation.toEventId);
    return from && to ? [{ from, to, relation }] : [];
  });
}
