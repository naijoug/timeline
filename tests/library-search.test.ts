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

test('calendar searches match year pages including spans, BCE and combined title/author queries', async () => {
  const {byYear} = await import('../src/core/year-index.server');
  const data = await GET().json() as LibraryIndex;
  for (const year of [-202, 758, 2008, 2020, 2024]) {
    const expected = [...byYear.get(year)!].flatMap(([key, events]) => events.map(e => `/${key}/events/${e.id}/`));
    const result = lookup(data, year < 0 ? '公元前 202 年' : String(year));
    assert.equal(result.year, year);
    assert.deepEqual(result.matches.map(m => m.path).sort(), expected.sort());
  }
  for (const input of ['2008 三体', '三体 2008', '刘慈欣 2008年 三体']) {
    const hit = lookup(data, input);
    assert.equal(hit.year, undefined);
    assert.equal(hit.matches.length, 2);
    assert.ok(hit.matches.every(entry => entry.start === 2008 && entry.title.includes('三体')));
  }
});

test('model spelling, literal edition names and language punctuation remain distinguishable', async () => {
  const data = await GET().json() as LibraryIndex;
  for (const input of ['GPT4o', 'GPT 4o', 'ＧＰＴ－４ｏ', 'GPT-4o']) {
    assert.equal(lookup(data, input).matches[0].title, 'GPT-4o');
  }
  assert.ok(lookup(data,'Rust 2024').matches.some(hit => hit.title.includes('Rust 2024') && hit.start === 2025));
  assert.ok(lookup(data,'C++26').matches.some(hit => hit.title.includes('C++26')));
  assert.ok(lookup(data,'C#').matches.every(hit => !hit.title.includes('C++')));
});


test('spaced civil years can be combined with keywords without consuming model versions', async () => {
  const index = await GET().json() as LibraryIndex;
  for (const query of ['垓下 公元前 202 年', '公元前 202 年 垓下', '垓下 前 ２０２ 年', '垓下 公元前202年']) {
    const result = lookup(index, query);
    assert.equal(result.year, undefined, query);
    assert.ok(result.matches.some(hit => hit.path.endsWith('/gaixia/')), query);
    assert.ok(result.matches.every(hit => hit.start <= -202 && (hit.end ?? hit.start) >= -202), query);
  }
  assert.ok(!lookup(index, '垓下 公元 202 年').matches.some(hit => hit.path.endsWith('/gaixia/')));
  assert.ok(lookup(index, 'GPT 2').matches.some(hit => hit.path === '/ai/events/gpt-2/'));
});
