import test from 'node:test';
import assert from 'node:assert/strict';
import { cohereTranscribeEvents, cohereTranscribeSources } from '../src/topics/ai/cohere-transcribe-2';
import { events } from '../src/topics/ai/events';
import { eventHref } from '../src/topics/ai/entities';
import { aiTimelines } from '../src/topics/ai/timelines';
import { aiCatalog } from '../src/topics/ai/adapter';
import { createExplorerPayload } from '../src/core/explorer-payload';

test('Transcribe 2 uses one model event and separates launch, access and editorial claims', () => {
  const [event] = cohereTranscribeEvents;
  assert.equal(events.filter(e => e.id === event.id).length, 1);
  assert.equal(event.date, '2026-12-07');
  assert.equal(eventHref(event), '/ai/models/cohere-transcribe/cohere-transcribe-2-release/');
  assert.deepEqual(aiTimelines.filter(t => t.entries.some(e => e.eventId === event.id)).map(t => t.id), ['ai-model-iterations']);
  assert.match(event.limitation, /不提供说话人区分或语音翻译/);
  assert.match(event.limitation, /未调用 API 或运行权重/);
  assert.equal(event.change?.evidence, '厂商报告');
  assert.equal(event.details?.filter(x => x.editorial).length, 1);
  assert.ok(event.details?.every(x => x.locator && x.sourceIds?.every(id => cohereTranscribeSources.some(s => s.id === id))));
  const payload = JSON.stringify(createExplorerPayload(aiCatalog));
  assert.ok(payload.includes(event.id));
  assert.ok(!payload.includes('transcribe-2-nano-serving-reading'));
});
