import test from 'node:test';
import assert from 'node:assert/strict';
import { events } from '../src/topics/ai/events';
import { sources } from '../src/topics/ai/sources';
import { aiCatalog } from '../src/topics/ai/adapter';
import { createExplorerPayload } from '../src/core/explorer-payload';

const id = 'inkling-2-mini-base-release';
test('Inkling Base is a distinct sourced weight release, not a Small or Mini assistant update', () => {
  const match = events.filter(event => event.id === id);
  assert.equal(match.length, 1);
  assert.equal(match[0].date, '2026-12-11');
  assert.deepEqual(match[0].entityIds, ['inkling']);
  assert.match(match[0].summary, /Apache 2\.0.*原始续写/);
  assert.match(match[0].limitation!, /没有为它发布独立评测/);
  assert.equal(match[0].details!.filter(section => section.editorial).length, 1);
  assert.equal(events.find(event => event.id === 'inkling-2-small-release')!.date, '2026-11-05');
  assert.equal(sources.find(source => source.id === 'inkling2-mini-post-trained-card')!.publishedAt, '2026-11-20');
  assert.ok(aiCatalog.timelines!.some(line => line.entries.some(entry => entry.eventId === id)));
  assert.ok(!JSON.stringify(createExplorerPayload(aiCatalog)).includes('inkling2-mini-base-training-reading'));
});
