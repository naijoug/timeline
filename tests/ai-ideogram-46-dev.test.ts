import test from 'node:test';
import assert from 'node:assert/strict';
import { ideogramDevEvents, ideogramDevSources } from '../src/topics/ai/ideogram-46-dev';
import { events } from '../src/topics/ai/events';
import { eventHref } from '../src/topics/ai/entities';
import { aiTimelines } from '../src/topics/ai/timelines';

test('Ideogram Dev preserves hosted date, downloadable weights and distinct license', () => {
  const [event] = ideogramDevEvents;
  assert.equal(events.filter(e => e.id === event.id).length, 1);
  assert.equal(event.date, '2026-12-09');
  assert.equal(ideogramDevSources.find(s => s.id === 'ideogram-46-hosted')?.publishedAt, '2026-11-19');
  assert.match(event.limitation, /权重 Apache 2.0/);
  assert.equal(eventHref(event), '/ai/models/ideogram/ideogram-46-dev-weights/');
  assert.deepEqual(aiTimelines.filter(t => t.entries.some(e => e.eventId === event.id)).map(t => t.id), ['ai-model-iterations']);
  assert.equal(event.details?.filter(x => x.editorial).length, 1);
  assert.ok(event.details?.every(x => x.locator && x.sourceIds?.every(id => ideogramDevSources.some(s => s.id === id))));
});
