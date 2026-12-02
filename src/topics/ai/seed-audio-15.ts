import type { Entity, Source, TimelineEvent } from './types';

const checkedAt = '2026-12-02';
const launch = 'https://seed.bytedance.com/zh/blog/introducing-seed-audio-1-5-audio-creation-for-professional-production';
const demo = 'https://seed.bytedance.com/en/seedaudio1_5';
const ark = 'https://docs.volcengine.com/docs/ark/seed-audio-1-5?lang=en';
const arkRelease = 'https://console.volcengine.com/ark/region%3Acn-beijing/docs/model-release-announcement';
const byteplus = 'https://docs.byteplus.com/en/docs/modelark/seed-audio-1-5';

export const seedAudioSources: Source[] = [
  { id: 'seed-audio-15-announcement', title: 'Seed Audio 1.5 正式发布', publisher: '字节跳动 Seed', url: launch, type: '官方公告', publishedAt: '2026-11-30', checkedAt, locator: '发布日期；音轨分离；时长与时间戳' },
  { id: 'seed-audio-15-demos', title: 'Seed Audio 1.5 · 交互示例', publisher: 'ByteDance Seed', url: demo, type: '官方文档', checkedAt, locator: '参考音视频；视频翻配；多轨分离演示' },
  { id: 'seed-audio-15-ark', title: 'Seed Audio 1.5 火山方舟教程', publisher: '火山引擎', url: ark, type: '官方文档', checkedAt, locator: '模型标识；Content Generation API；翻配和音轨输出' },
  { id: 'seed-audio-15-ark-release', title: '火山方舟模型版本发布公告', publisher: '火山引擎', url: arkRelease, type: '官方公告', checkedAt, locator: '2026-12-02 更新；doubao-seed-audio-1-5-261128 新发布' },
  { id: 'seed-audio-15-byteplus', title: 'Seed Audio 1.5 on ModelArk', publisher: 'BytePlus', url: byteplus, type: '官方文档', checkedAt, locator: 'Model ID; input/output modes; dubbing languages' },
];

export const seedAudioEntities: Entity[] = [{
  id: 'seed-audio', name: 'Seed Audio', type: 'family', company: '字节跳动',
  description: '面向音频与视频后期制作的生成模型。模型公告、平台 API 上线与具体账户可用性分别核查。',
  tags: ['音频生成', '视频翻配', '音轨分离'], sourceIds: seedAudioSources.map(({ id }) => id),
}];

export const seedAudioEvents: TimelineEvent[] = [{
  id: 'seed-audio-1-5-release', date: '2026-11-30', dateLabel: '2026年11月30日（团队公告；方舟 API 12月2日）',
  title: 'Seed Audio 1.5：从画面参考到可编辑音轨', subtitle: '多模态参考 · 音轨分离 · 火山方舟 API',
  summary: '字节跳动 Seed 于 11 月 30 日发布 Seed Audio 1.5，展示画面配音、时间戳控制与多轨分离；12 月 2 日火山方舟将该模型列为新发布。',
  significance: '编辑分析：重点不是把视频一次性配完，而是把语音、音乐和音效保留为可替换素材。对后期团队，局部返工是否省时，比单个精选样例是否自然更值得检验。',
  limitation: '厂商演示与文档不代表独立实测，不由文档推断任意账户已开通。未核实开放权重、API 账号实际可用性及中国大陆 1.5 的实际费率。',
  tracks: ['models'], company: '字节跳动', entityIds: ['seed-audio'], sourceIds: seedAudioSources.map(({ id }) => id),
  kind: '模型发布', milestone: true, tags: ['音频生成', '视频翻配', '音轨分离'],
  change: {
    baseline: 'Seed Audio 1.0（厂商公告中的前代对照）',
    improvements: ['厂商将单次音频生成上限从 2 分钟扩至 6 分钟', '使用参考音频或画面补声音，支持标记时间以及后期独立音轨'],
    tradeoffs: '时长上限因模式而异，不等于所有输入或所有平台都可生成 6 分钟；1.0 的 OpenSpeech 接口与 1.5 的方舟 API 不通用。',
    evidence: '厂商报告', sourceIds: ['seed-audio-15-announcement', 'seed-audio-15-ark'],
  },
  details: [
    { label: '11 月 30 日：厂商能力与示例', text: '官方展示以文本、音频和画面举例，生成或控制对白、音乐、音效和环境声；也展示多语言翻配。时间戳控制和主观听评属于厂商报告，不保证任意素材的对齐质量。', sourceIds: ['seed-audio-15-announcement', 'seed-audio-15-demos'], locator: '音频参考；多语翻配；时间戳控制' },
    { label: '12 月 2 日：平台接口和模型标识', text: '火山方舟公告与教程明确列出 doubao-seed-audio-1-5-261128，通过 Content Generation API 调用。BytePlus ModelArk 文档另列 dola-seed-audio-1-5-261128；两地标识不能互换。这里记录文档和发布公告，不把它当作账户级调用验证。', sourceIds: ['seed-audio-15-ark-release', 'seed-audio-15-ark', 'seed-audio-15-byteplus'], locator: '模型版本公告；各平台 Model ID' },
    { label: '编辑分析：先验证交付物，而非只听成片', text: '旧接口迁移前，先对照模式、音轨文件及是否需要合成视频，再用一段有对白、音乐及环境声的授权样片验证可替换程度。多轨输出不能被当作任意乐器的逐轨分离保证。', sourceIds: ['seed-audio-15-demos', 'seed-audio-15-ark'], locator: '多轨分离演示；API 输出说明' },
  ],
  recommendedResources: [{
    id: 'seed-audio-15-demo-reading', title: 'Seed Audio 1.5 参考生成与多轨示例', creator: 'ByteDance Seed', kind: 'article', url: demo, checkedAt,
    match: '对照厂商给出的画面、提示与生成音轨，理解可拆开的后期操作。', scopeNote: '厂商精选演示，不是独立评测。', locator: '视频参考、翻配、多轨分离',
  }],
}];
