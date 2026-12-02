import assert from 'node:assert/strict';
import test from 'node:test';
import { seedAudioEntities, seedAudioEvents, seedAudioSources } from '../src/topics/ai/seed-audio-15';
import { aiTimelines } from '../src/topics/ai/timelines';

test('Seed Audio 1.5 distinguishes model announcement from platform availability', () => {
  const [event] = seedAudioEvents;
  assert.equal(event.date, '2026-11-30');
  const api = event.details?.find(detail => detail.label.includes('12 月 2 日'));
  assert.ok(api);
  assert.match(api.text, /doubao-seed-audio-1-5-261128/);
  assert.match(api.text, /dola-seed-audio-1-5-261128/);
  assert.match(event.limitation, /未核实开放权重/);
  assert.equal(event.change?.evidence, '厂商报告');
  const known = new Set(seedAudioSources.map(source => source.id));
  for (const id of [...event.sourceIds, ...seedAudioEntities[0].sourceIds, ...event.details!.flatMap(section => section.sourceIds ?? [])]) assert.ok(known.has(id));
  for (const line of ['ai-milestones', 'ai-model-iterations']) {
    assert.equal(aiTimelines.find(timeline => timeline.id === line)?.entries.filter(entry => entry.eventId === event.id).length, 1);
  }
});
