import type { Source, TimelineEvent } from './types';

const checkedAt = '2026-12-11';
export const astra63Sources: Source[] = [
  { id: 'astra63-api-log', title: 'OpenAI API Changelog：2026 年 12 月 11 日', publisher: 'OpenAI', url: 'https://developers.openai.com/api/docs/changelog', type: '官方文档', checkedAt, locator: 'December 2026；12 月 11 日三个 GPT-6.3 Astra 条目' },
  { id: 'astra63-model-card', title: 'GPT-6.3 Astra Model', publisher: 'OpenAI', url: 'https://developers.openai.com/api/docs/models/gpt-6.3-astra', type: '官方文档', checkedAt, locator: 'Overview；Modalities；Tools；Standard pricing' },
  { id: 'astra63-migration', title: 'Using GPT-6.3', publisher: 'OpenAI', url: 'https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.3-astra', type: '官方文档', checkedAt, locator: 'What’s new；Migrating from GPT-6.2 Astra' },
  { id: 'astra63-help-notes', title: 'Model Release Notes：GPT-6.3 Astra in the OpenAI API', publisher: 'OpenAI', url: 'https://help.openai.com/en/articles/9624314-model-release-notes', type: '官方文档', checkedAt, locator: 'December 11, 2026；GPT-6.3 Astra in the OpenAI API' },
];

export const astra63Events: TimelineEvent[] = [{
  id: 'gpt-6-3-astra-api', date: checkedAt, dateLabel: '2026年12月11日（官方更新日志日期）',
  title: 'GPT-6.3 Astra 开放 API：音频理解与长时推理',
  company: 'OpenAI', kind: 'API 开放', tracks: ['models'], entityIds: ['gpt'], milestone: true,
  summary: 'OpenAI 将 GPT-6.3 Astra 上架 Responses API 与 Chat Completions。Responses API 同步支持直接理解录音、按需查看视频片段，并推出最长单轮 24 小时的持续推理 beta。',
  significance: '编辑解读：这次值得记录的变化，是模型能够直接利用录音与视频证据，并为单个目标反复检查。模型可用不等于所有新功能都已正式发布。',
  limitation: '已核实的是 OpenAI 托管 API 与持续推理 beta，不是开放权重；不据此推断 ChatGPT、Codex 或第三方云对所有账户已开放。未实际调用 API。',
  sourceIds: astra63Sources.map(source => source.id), tags: ['Astra', '音频理解', '视频理解', '持续推理', 'API'],
  change: {
    baseline: 'GPT-6.2 Astra（官方迁移指南的直接对照版本）',
    improvements: ['Responses API 可直接分析录音', '支持工具按需查看录制视频', '持续推理 beta 增加单轮可用时间'],
    tradeoffs: '旧 Pro 模式和 Ultrafast 档不兼容；长任务要单独验收质量、耗时和总成本。',
    evidence: '厂商报告', sourceIds: ['astra63-api-log', 'astra63-migration'],
  },
  details: [
    { label: '经过：模型上架，持续推理另标 beta', text: '12 月 11 日官方日志列出 gpt-6.3-astra 和两个 API 入口。最长 24 小时是 Responses API 持续推理 beta 的单轮预算上限，不是普通请求的默认时长，也不是完成承诺。', sourceIds: ['astra63-api-log', 'astra63-help-notes'], locator: '12 月 11 日发布记录与持续推理 beta' },
    { label: '模态：直接理解录音，视频通过工具读取', text: 'Responses API 可直接输入音频，不必先转成文字；视频理解则通过工具按需查看片段，可回看画面或听音轨。两者不是实时语音对话，也不是生成视频。', sourceIds: ['astra63-api-log', 'astra63-model-card'], locator: 'Audio understanding；Video understanding；Modalities' },
    { label: '迁移：不应原样沿用 Pro 或 Ultrafast', text: '官方迁移指南指出，6.3 Astra 不支持 Pro 推理模式或 Ultrafast 服务档；仍支持 Fast。切换模型前应核查已有请求和保存配置，避免把旧模式当成新版本默认行为。', sourceIds: ['astra63-migration', 'astra63-model-card'], locator: 'Migrating from GPT-6.2 Astra；Fast mode' },
    { label: '从可验收的小任务开始', text: '先让模型从短录音或视频定位一条已知证据，检查时间点、引用和事实；再考虑长时任务，并单独比较验收结果、总成本与人工介入次数。更长的运行预算本身不证明结果更可靠。', editorial: true, sourceIds: ['astra63-api-log', 'astra63-migration'], locator: '据 API 能力和迁移文档作编辑归纳' },
  ],
  recommendedResources: [
    { id: 'astra63-migration-reading', title: 'Using GPT-6.3：从 GPT-6.2 Astra 迁移', creator: 'OpenAI', series: 'OpenAI API Documentation', kind: 'article', url: 'https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.3-astra', checkedAt, match: '先核对旧推理模式与服务档，再比较新旧模型。', scopeNote: '已读迁移章节；未执行付费请求。', locator: 'Migrating from GPT-6.2 Astra' },
  ],
}];
