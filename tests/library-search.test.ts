import assert from 'node:assert/strict';
import test from 'node:test';
import { GET } from '../src/pages/library-index.json.ts';
import { lookup, type LibraryIndex } from '../src/core/library-search';
import { safeTimelineReturn } from '../src/core/mobile-navigation';
import { catalogs } from '../src/core/year-index.server';

test('cross-topic search indexes every event once and recognizes titles, people, tags and civil years', async () => {
  const data = await GET().json() as LibraryIndex;
  assert.equal(data.entries.length, catalogs.reduce((n,c) => n+c.events.length,0));
  assert.equal(new Set(data.entries.map(e => e.path)).size, data.entries.length);
  assert.ok(lookup(data,'《三体》 刘慈欣').matches.some(e => e.title === '《三体》开始连载'));
  assert.ok(lookup(data,'ＴＲＡＮＳＦＯＲＭＥＲ').matches.some(e => e.path === '/ai/events/transformer/'));
  assert.ok(lookup(data,'赤壁').matches[0].path.endsWith('/chibi/'));
  assert.equal(lookup(data,'前202').year, -202);
  assert.equal(lookup(data,'0').year, undefined);
  assert.equal(lookup(data,'2020').year, 2020);
  assert.deepEqual(lookup(data,'　').matches, []);
  assert.ok(!data.entries.some(e => 'sources' in e || 'details' in e));
});

test('search returns require an entry anchor and stay within the deployment path', () => {
  const prefix = '/timeline/ai/';
  const safe = (url: string) => safeTimelineReturn(url, 'https://example.org', prefix);
  const hit = '/timeline/?find=GPT#hit-ai-events-gpt-2';
  assert.equal(safe(hit), hit);
  for (const invalid of ['https://example.net'+hit, hit.replace('/timeline',''), hit.replace('#hit-','#event-'), hit.replace('find=', 'q='), hit.replace('#', '&event=gpt-2#')]) {
    assert.equal(safe(invalid), null);
  }
});
