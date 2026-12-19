import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { events } from '../src/topics/ai/events';
import { sources } from '../src/topics/ai/sources';
import { entities, relations } from '../src/topics/ai/entities';
import { validateCatalog as validateAI } from '../src/topics/ai/validate';
import { aiCatalog } from '../src/topics/ai/adapter';
import { timelineEvents } from '../src/core/timelines';
import { validateCatalog } from '../src/core/validate';
import { eventLane, isKeyEvent, chinaCompanies } from '../src/topics/ai/config';

test('cumulative release data preserves Hy4, Kimi and GPT-6 Cyber nodes', () => {
  assert.equal(events.length, 356);
  assert.equal(sources.length, 532);
  assert.equal(new Set(events.map(event => event.id)).size, events.length);
  assert.equal(new Set(sources.map(source => source.id)).size, sources.length);
  const models = timelineEvents(aiCatalog, ['ai-model-iterations']);
  assert.equal(models.length, 225);
  for (const id of ['tencent-hy4-release', 'kimi-k3-1-pro-weights-confirmed', 'gpt-6-cyber-restricted-release', 'ernie-5-5-flash-base', 'gemini-omni-1-2-flash-ga', 'openai-images-2-6-release', 'muse-ember-release', 'seedream-5-5-release']) {
    assert.equal(models.filter(event => event.id === id).length, 1);
  }
  assert.equal(events.filter(event => eventLane(event) === 'models').length, 216);
  assert.equal(events.filter(event => eventLane(event) === 'models' && chinaCompanies.has(event.company || '')).length, 88);
  for (const id of ['baidu-ernie-evolve-research', 'nvidia-groot2-research']) {
    assert.equal(events.filter(event => event.id === id).length, 1);
  }
  assert.equal(models.filter(event => event.id === 'nvidia-groot2-research').length, 1);
  assert.ok(!models.some(event => event.id === 'baidu-ernie-evolve-research'));
  assert.equal(eventLane(events.find(event => event.id === 'baidu-ernie-evolve-research')!), 'methods');
  const main = timelineEvents(aiCatalog, ['ai-milestones']);
  for (const id of ['baidu-ernie-evolve-research', 'nvidia-groot2-research']) {
    assert.ok(!main.some(event => event.id === id));
  }
  assert.deepEqual(validateCatalog(aiCatalog), []);
  assert.deepEqual(validateAI(events, entities, sources, relations), []);
});

test('generated coverage preserves the distinction between Kimi announcement and confirmation', () => {
  const generator = readFileSync(new URL('../scripts/ai-coverage.ts', import.meta.url), 'utf8');
  const report = readFileSync(new URL('../docs/ai-coverage.md', import.meta.url), 'utf8');
  assert.ok(report.includes(`当前工作区共 ${events.length} 个事件、${entities.length} 个对象、${sources.length} 份来源`));
  const modelEvents = events.filter(event => eventLane(event) === 'models');
  assert.ok(report.includes(`| 模型演进 | ${modelEvents.length} | ${modelEvents.filter(isKeyEvent).length} | ${modelEvents.filter(event => chinaCompanies.has(event.company || '')).length} |`));
  for (const text of [generator, report]) {
    assert.match(text, /当时的完整权重预告保留为历史快照/);
    assert.match(text, /不推断首次公开日/);
    assert.match(text, /不代表完整下载或推理验证/);
    assert.ok(!text.includes('完整权重计划于 11 月 4 日前发布，不记录为已经开放。'));
  }
});

test('Kling preview identifies the host and separates the draft from a final render', () => {
  const event = events.find(item => item.id === 'kling-45-fal-preview')!;
  assert.equal(event.date, '2026-12-14');
  assert.match(event.kind!, /预览/);
  assert.match(event.limitation!, /不是快手全渠道正式发布/);
  assert.ok(event.details!.some(detail => detail.text.includes('同一账户且不超过 14 天')));
  assert.ok(event.details!.some(detail => detail.editorial));
  assert.ok(sources.some(source => source.id === 'kling45-fal-draft' && source.url.endsWith('/draft-to-video/api')));
});

test('Seed 2.2 Turbo keeps the two Ark IDs and documents migration without claiming open weights', () => {
  const event = timelineEvents(aiCatalog, ['ai-model-iterations']).find(item => item.id === 'doubao-seed-22-turbo-ark')!;
  assert.equal(event.time.start.day, 16);
  const raw = events.find(item => item.id === event.id)!;
  assert.match(raw.limitation!, /不是开放权重/);
  assert.match(raw.limitation!, /不是原生音频输出/);
  assert.ok(raw.details?.some(row => row.text.includes('doubao-seed-2-2-turbo-261215') && row.text.includes('coze-2-2-turbo-261215')));
  assert.ok(raw.details?.some(row => row.text.includes('默认为 high') && row.text.includes('output_config.effort')));
  assert.ok(raw.details?.some(row => row.editorial));
});

test('Muse creative release keeps model API surfaces and access limits distinct', () => {
  const id = 'meta-muse-video-image-2';
  const event = events.find(item => item.id === id)!;
  assert.equal(event.date, '2026-12-16');
  assert.equal(event.company, 'Meta');
  assert.match(event.limitation!, /不是开放权重/);
  assert.match(event.details![0].text, /muse-video-2\.0.*异步/);
  assert.match(event.details![1].text, /muse-image-2\.0.*同步.*视频接口不在该范围/);
  for (const line of ['ai-milestones', 'ai-model-iterations']) {
    assert.equal(timelineEvents(aiCatalog, [line], true).filter(item => item.id === id).length, 1);
  }
});

test('Gemini Live release separates model, transport and mobile rollout', () => {
  const id = 'gemini-live-1-duplex-1';
  const event = events.find(item => item.id === id)!;
  assert.equal(event.date, '2026-12-16');
  assert.match(event.details![0].text, /gemini-live-1 为 Stable \/ GA.*gemini-live-duplex-1 在 v1beta/);
  assert.match(event.details![0].text, /移动端逐步上线|应用侧逐步推送/);
  assert.match(event.details![1].text, /BidiGenerateContent.*只支持 Live Interactions/);
  assert.match(event.limitation!, /非开放权重/);
  for (const line of ['ai-milestones', 'ai-model-iterations']) {
    assert.equal(timelineEvents(aiCatalog, [line], true).filter(item => item.id === id).length, 1);
  }
});

test('Seed-World distinguishes invited API access, a live session, and recorded output', () => {
  const id = 'doubao-seed-world-10-ark-preview';
  const event = events.find(item => item.id === id)!;
  assert.match(event.kind!, /邀测/);
  assert.match(event.dateLabel!, /更新日/);
  assert.match(event.details![0].text, /doubao-seed-world-1-0-preview-261215.*申请/);
  assert.match(event.details![1].text, /60 秒.*MP4.*JSONL.*没有列出可编辑场景格式/);
  assert.ok(event.details!.some(row => row.editorial));
  for (const line of ['ai-milestones', 'ai-model-iterations']) {
    assert.equal(timelineEvents(aiCatalog, [line], true).filter(item => item.id === id).length, 1);
  }
});

test('Lyria 4 keeps section editing, API input and rollout separate', () => {
  const id = 'lyria-4-music-co-production';
  const event = events.find(item => item.id === id)!;
  assert.equal(event.date, '2026-12-15');
  assert.match(event.details![0].text, /48 kHz.*一次处理一条/);
  assert.match(event.details![1].text, /纯器乐参考.*Ultra.*私有预览/);
  assert.ok(event.details!.some(row => row.editorial));
  for (const line of ['ai-milestones', 'ai-model-iterations']) {
    assert.equal(timelineEvents(aiCatalog, [line], true).filter(item => item.id === id).length, 1);
  }
});

test('DeepSeek 1214 records the stable API name, prior baseline and MIT weights independently', () => {
  const id = 'deepseek-v4-1-flash-1214';
  const event = events.find(item => item.id === id)!;
  assert.equal(event.date, '2026-12-14');
  assert.equal(event.change?.baselineEventId, 'deepseek-v4-1-flash-1017');
  assert.match(event.details![0].text, /deepseek-flash.*两个旧模型已退役/);
  assert.match(event.details![1].text, /48 个 safetensors.*MIT/);
  assert.ok(event.details?.some(row => row.editorial));
  for (const line of ['ai-milestones', 'ai-model-iterations']) {
    assert.equal(timelineEvents(aiCatalog, [line], true).filter(item => item.id === id).length, 1);
  }
});

test('Muse Realtime Voice separates hosted audio, delegated work and benchmark costs', () => {
  const id = 'meta-muse-realtime-voice';
  const event = events.find(item => item.id === id)!;
  assert.equal(event.date, '2026-12-17');
  assert.equal(event.change?.baselineEventId, 'gemini-live-1-duplex-1');
  assert.match(event.limitation, /不是开放权重/);
  assert.match(event.details![1].text, /默认关闭委派/);
  assert.match(event.details![2].text, /0\.02 美元.*无人说话.*1\.41 美元\/小时/);
  assert.ok(event.details!.some(row => row.editorial));
  assert.equal(sources.find(source => source.id === 'muse-voice-aa')?.publisher, 'Artificial Analysis');
  for (const line of ['ai-milestones', 'ai-model-iterations']) {
    assert.equal(timelineEvents(aiCatalog, [line], true).filter(item => item.id === id).length, 1);
  }
});

test('Hy Image 3.5 distinguishes its TokenHub launch, preview, output modes and China pricing', () => {
  const id = 'tencent-hy-image-35-tokenhub';
  const event = events.find(item => item.id === id)!;
  assert.equal(event.date, '2026-12-17');
  assert.match(event.dateLabel!, /TokenHub 新增支持日/);
  assert.match(event.details![0].text, /hy-image-v3\.5-preview.*2K.*4K/);
  assert.match(event.details![1].text, /partial.*不承诺 60 张成品/);
  assert.match(event.details![2].text, /2K 标准图.*0\.20 元.*2K 透明图.*0\.30 元/);
  assert.match(event.limitation!, /不是开放权重/);
  assert.ok(event.details?.some(row => row.editorial));
  for (const line of ['ai-milestones', 'ai-model-iterations']) {
    assert.equal(timelineEvents(aiCatalog, [line], true).filter(item => item.id === id).length, 1);
  }
});

test('Inkling Interaction preview distinguishes playground access, partner API and later availability', () => {
  const event = events.find(item => item.id === 'inkling-interaction-preview')!;
  assert.equal(event.date, '2026-12-17');
  assert.match(event.kind!, /预览/);
  assert.match(event.limitation!, /美国年满 18 岁.*候补名单.*不是公开 API.*公开权重/);
  assert.ok(event.details?.some(section => section.editorial && section.text.includes('后台工具自动取消')));
  assert.ok(event.details?.some(section => section.text.includes('每秒 1 帧') && section.text.includes('不可导出')));
  assert.ok(event.sourceIds.includes('inkling-interaction-aa'));
  for (const id of ['ai-milestones', 'ai-model-iterations']) {
    assert.equal(timelineEvents(aiCatalog, [id]).filter(item => item.id === event.id).length, 1);
  }
});

test('Seedance 2.6 separates official launch, Ark standard API and future Flash', () => {
  const id = 'seedance-26-ark-release';
  const event = events.find(item => item.id === id)!;
  assert.equal(event.date, '2026-12-16');
  assert.match(event.limitation!, /不是开放权重/);
  assert.match(event.details![0].text, /doubao-seedance-2-6-261215.*仍待开放/);
  assert.match(event.details![1].text, /不是从 2.5 到 2.6 才出现/);
  assert.ok(event.details?.some(detail => detail.editorial));
  for (const line of ['ai-milestones', 'ai-model-iterations']) {
    assert.equal(timelineEvents(aiCatalog, [line]).filter(item => item.id === id).length, 1);
  }
});

test('Agent Arena separates the announcement, selected datasets and evaluation scope', () => {
  const event = events.find(item => item.id === 'agent-arena-research-data-release')!;
  assert.equal(event.date, '2026-12-18');
  assert.equal(eventLane(event), 'methods');
  assert.equal(event.milestone, false);
  assert.match(event.limitation!, /不能除以 10,000/);
  assert.equal(sources.find(source => source.id === 'agent-arena-data-paper')?.publishedAt, '2026-12-16');
  assert.ok(event.details?.some(detail => detail.editorial));
  assert.ok(event.details?.some(detail => /仅适用于用户提示词|只适用于用户提示词/.test(detail.text)));
  assert.ok(!timelineEvents(aiCatalog, ['ai-agent-products', 'ai-model-iterations']).some(item => item.id === event.id));
});
