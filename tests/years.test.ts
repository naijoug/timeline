import test from 'node:test';
import assert from 'node:assert/strict';
import { parseYear, yearStatus, yearRelations, indexYears } from '../src/core/year-index';
import { years, catalogs, byYear } from '../src/core/year-index.server';
import { recordContinuationHref, safeTimelineReturn } from '../src/core/mobile-navigation';
import { overlaps, yearCoordinate } from '../src/core/time';
import { chinaHistory } from '../src/topics/china-history/catalog';

test('year lookup accepts civil years including BCE and rejects invalid values', () => {
  for (const input of ['前202', '-202', '公元前 ２０２ 年']) assert.equal(parseYear(input), -202);
  assert.equal(parseYear('公元 2024年'), 2024);
  for (const input of ['0', '前0', '1.1', '-1年后', '', '1e3', '公元前-21']) assert.equal(parseYear(input), undefined);
});

test('year index agrees with every topic interval and never emits civil year zero', () => {
  const sample = chinaHistory.events[0];
  const crossing = { ...sample, time: { kind: 'duration' as const, start: {year: -1}, end: {year: 1} } };
  assert.deepEqual([...indexYears([{...chinaHistory, events: [crossing]}]).keys()], [-1, 1]);
  assert.ok(!years.includes(0));
  for (const catalog of catalogs) {
    for (const year of years) {
      const at = yearCoordinate(year);
      const expected = catalog.events.filter(event => overlaps(event.time, at, at));
      assert.deepEqual((byYear.get(year)?.get(catalog.topic.id) || []).map(e => e.id).sort(), expected.map(e => e.id).sort());
    }
    for (const event of catalog.events) assert.ok(byYear.get(event.time.start.year)?.get(catalog.topic.id)?.includes(event));
  }
});

test('dates retain precision and only explicit relations with both endpoints present are shown', () => {
  assert.equal(byYear.get(2020)?.size, 4);
  const events = byYear.get(-202)!.get('china-history')!;
  const link = yearRelations(chinaHistory, events).find(x => x.from.id === 'gaixia' && x.to.id === 'western-han-founded')!;
  assert.ok(link.relation.locator && link.relation.sourceIds.length);
  assert.equal(yearRelations(chinaHistory, [link.from]).length, 0);
  const event = byYear.get(758)!.get('china-history')!.find(e => e.title === '安史之乱')!;
  assert.equal(yearStatus(event.time, 758), '跨年持续');
  assert.equal(yearStatus(event.time, 755), '当年开始');
  assert.equal(yearStatus(event.time, 763), '当年结束');
  assert.equal(yearStatus({kind:'uncertain', start:{year:1}}, 1), '纪年待考');
  assert.equal(yearStatus({kind:'point', start:{year:-100, approximate:true}}, -100), '约略纪年');
});

test('year returns remain on this deployment, preserve the anchor across related records and reject malformed targets', () => {
  const origin = 'https://example.org';
  for (const base of ['', '/timeline']) {
    const prefix = base + '/china-history/';
    const path = base + '/years/-202/#entry-china-history-gaixia';
    assert.equal(safeTimelineReturn(path, origin, prefix), path);
    const continuation = recordContinuationHref(prefix + 'events/chibi/', path, origin, prefix)!;
    assert.equal(new URL(continuation, origin).searchParams.get('return'), path);
    for (const value of ['https://other.example'+path, '/other'+path, path.replace('-202', '0'), path.replace('#','?event=x#'), path.replace('entry-', 'other-')]) {
      assert.equal(safeTimelineReturn(value, origin, prefix), null, value);
    }
  }
});
