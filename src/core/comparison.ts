import type { ExplorerEvent, TimelineDefinition } from './types';

/** Build both columns from the same filtered, ordered union as merged reading. */
export function compareTimelines(lines: TimelineDefinition[], catalogEvents: ExplorerEvent[]) {
  if (lines.length !== 2) return;
  const startYears = new Map(catalogEvents.map(event => [event.id, event.time.start.year]));
  const columns = lines.map(line => ({
    line,
    ids: new Set(line.entries.map(entry => entry.eventId)),
    years: new Set(line.entries.map(entry => startYears.get(entry.eventId))),
  }));
  return (year: number, events: ExplorerEvent[]) => {
    const shared: ExplorerEvent[] = [];
    const sides = columns.map(({ line, years }) => ({
      line, hasYear: years.has(year), events: [] as ExplorerEvent[],
    }));
    for (const event of events) {
      const left = columns[0].ids.has(event.id);
      const right = columns[1].ids.has(event.id);
      if (left && right) shared.push(event);
      else if (left) sides[0].events.push(event);
      else if (right) sides[1].events.push(event);
    }
    return { sides, shared, both: shared.length > 0 || sides.every(side => side.events.length > 0) };
  };
}
