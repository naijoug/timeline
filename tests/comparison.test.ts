import assert from 'node:assert/strict';
import test from 'node:test';
import { aiViewQuery } from '../src/core/ai-view-state';
import { compareTimelines } from '../src/core/comparison';
import { readingExplorerEvents, readingExplorerQuery, restoreReadingExplorer } from '../src/core/mobile-navigation';
import { selectedTimelines } from '../src/core/timelines';
import { aiCatalog } from '../src/topics/ai/adapter';
import { writersCatalog } from '../src/topics/writers/catalog';
import { chinaHistory } from '../src/topics/china-history/catalog';

const writers = 'zi-jin-chen,ma-bo-yong';
test('comparison requires two distinct valid lines and an explicit request', () => {
  for (const query of ['?lines=' + writers, '?lines=all&view=compare', '?lines=zi-jin-chen,missing&view=compare',
    '?lines=zi-jin-chen,zi-jin-chen&view=compare', '?lines=' + writers + ',liu-cixin&view=compare']) {
    const state = restoreReadingExplorer(query, writersCatalog);
    assert.ok(!state.compare);
    assert.doesNotMatch(readingExplorerQuery(state), /view=/);
  }
  const query = '?lines=ma-bo-yong,zi-jin-chen&view=compare&from=2012&to=2024&order=desc&q=长';
  const state = restoreReadingExplorer(query, writersCatalog);
  assert.ok(state.compare);
  assert.equal(state.timelineIds?.join(','), writers);
  assert.deepEqual(restoreReadingExplorer(readingExplorerQuery(state), writersCatalog), state);
  assert.ok(!restoreReadingExplorer(query, writersCatalog, '', '', {}, 'liu-cixin').compare);
});

test('AI comparison preserves the legacy lane, ordering and local importance filters', () => {
  const presentation = { urlFormat: 'ai' as const };
  const state = restoreReadingExplorer('?lines=ai-milestones,ai-model-iterations&view=compare&lane=models&all=0&order=asc', aiCatalog, '', '', presentation);
  const restored = restoreReadingExplorer(readingExplorerQuery(state, aiViewQuery), aiCatalog, '', '', presentation);
  assert.deepEqual(restored, state);
  const results = readingExplorerEvents(aiCatalog, restored, presentation);
  assert.ok(results.length);
  assert.ok(results.every(event => event.category === 'models'));
  assert.deepEqual(results, readingExplorerEvents(aiCatalog, { ...state, compare: false }, presentation));
});

test('each pair partitions the ordered union without duplicates, including BCE and disjoint years', () => {
  for (const catalog of [writersCatalog, aiCatalog, chinaHistory]) {
    for (const [i, left] of catalog.timelines!.entries()) {
      for (const right of catalog.timelines!.slice(i + 1)) {
        const state = restoreReadingExplorer(`?lines=${left.id},${right.id}&view=compare&order=desc`, catalog);
        const group = compareTimelines(selectedTimelines(catalog, state.timelineIds), catalog.events)!;
        const union = readingExplorerEvents(catalog, state);
        for (const year of new Set(union.map(e => e.time.start.year))) {
          const visible = union.filter(e => e.time.start.year === year);
          const { shared, sides } = group(year, visible);
          const shown = [...shared, ...sides.flatMap(side => side.events)];
          assert.deepEqual(shown.map(e => e.id).sort(), visible.map(e => e.id).sort());
          for (const side of sides) {
            const members = visible.filter(e => side.line.entries.some(entry => entry.eventId === e.id));
            assert.equal(side.hasYear, members.length > 0);
            assert.deepEqual(side.events, members.filter(e => !shared.includes(e)));
            assert.ok(shared.every(e => members.some(member => member.id === e.id)));
          }
        }
      }
    }
  }
});
