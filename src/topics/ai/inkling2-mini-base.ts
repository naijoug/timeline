import type { Source, TimelineEvent } from './types';

const checkedAt = '2026-12-13';
const announcement = 'https://thinkingmachines.ai/news/inkling-2-mini-base/';
const card = 'https://thinkingmachines.ai/model-card/inkling-2-mini-base/';
const weights = 'https://huggingface.co/thinkingmachines/Inkling-2-Mini-Base/tree/main';

export const inkling2MiniBaseSources: Source[] = [
  { id: 'inkling2-mini-base-announcement', title: 'Inkling 2 Mini Base', publisher: 'Thinking Machines Lab', url: announcement, type: '官方公告', checkedAt, publishedAt: '2026-12-11', locator: 'Phases of training；Experiment with Inkling 2 Mini Base today' },
  { id: 'inkling2-mini-base-card', title: 'Inkling 2 Mini Base Model Card', publisher: 'Thinking Machines Lab', url: card, type: '官方文档', checkedAt, locator: 'Intended uses；Model properties；Methods of distribution；Evaluations' },
  { id: 'inkling2-mini-base-weights', title: 'Inkling-2-Mini-Base · Files', publisher: 'Thinking Machines Lab · Hugging Face', url: weights, type: '官方文档', checkedAt, locator: 'Apache 2.0 标示与权重文件目录；未下载运行' },
  { id: 'inkling2-mini-post-trained-card', title: 'Inkling 2 Mini Model Card', publisher: 'Thinking Machines Lab', url: 'https://thinkingmachines.ai/model-card/inkling-2-mini/', type: '官方文档', checkedAt, publishedAt: '2026-11-20', locator: 'Date of release；Intended uses' },
];

export const inkling2MiniBaseEvents: TimelineEvent[] = [{
  id: 'inkling-2-mini-base-release',
  date: '2026-12-11',
  dateLabel: '2026年12月11日（官方公告日）',
  title: 'Inkling 2 Mini Base：开放后训练前的研究基座',
  company: 'Thinking Machines Lab',
  kind: '模型权重开放',
  tracks: ['models'],
  entityIds: ['inkling'],
  summary: 'Thinking Machines Lab 公开 Inkling 2 Mini 的预训练检查点：Hugging Face 提供 Apache 2.0 权重，Tinker 提供原始续写采样与 LoRA 微调。它不是 11 月 20 日发布的后训练助手版本。',
  significance: '编辑分析：同时提供基座与后训练版本，让研究者比较角色、指令遵循等行为在后训练前后的变化，而不必把不同模型家族当成对照。',
  limitation: '基座不面向终端用户聊天；厂商没有为它发布独立评测套件，不沿用后训练版成绩。本轮未下载权重、实跑推理或微调。',
  sourceIds: inkling2MiniBaseSources.map(source => source.id),
  tags: ['开放权重', '预训练基座', '多模态', '模型定制'],
  milestone: false,
  change: { baseline: '2026年11月20日的 Inkling 2 Mini 后训练版', improvements: ['新提供后训练之前的可下载检查点，便于对照与定制研究'], tradeoffs: '这是发布范围的变化，不是质量升级；原始基座不能按助手能力或评分使用。', evidence: '厂商报告', sourceIds: ['inkling2-mini-base-card', 'inkling2-mini-post-trained-card'] },
  details: [
    { label: '日期：两次发布不是同一个检查点', locator: '公告训练阶段及后训练模型卡发布日期', text: '11月20日发布的是后训练的 Inkling 2 Mini。12月11日公布的是其训练起点，位于监督微调、中期训练和强化学习之前；不是助手版升级，也不是 Inkling 2 Small 的开放权重。', sourceIds: ['inkling2-mini-base-announcement', 'inkling2-mini-post-trained-card'] },
    { label: '可用性：可下载权重与托管采样分开', locator: '模型卡 Methods of distribution；权重文件目录', text: '发布者的 Hugging Face 仓库列有权重文件，许可标为 Apache 2.0。模型卡另列 Tinker 的 LoRA 微调和原始续写采样入口。下载权限和托管能力是两件事；不把原始续写接口写成聊天接口。', sourceIds: ['inkling2-mini-base-card', 'inkling2-mini-base-weights'] },
    { label: '规格与用法边界', locator: '模型卡 Model properties', text: '模型卡给出 264 亿总参数，循环三遍时每个 token 激活计算量对应约 54 亿参数，单遍约 34 亿。训练上下文最高 512K token；输入为图像与文本，输出为文本。训练长度不是每个部署环境的上限，也不保证长输入实测质量。', sourceIds: ['inkling2-mini-base-card'] },
    { label: '编辑分析：对照行为，不搬用助手榜单', locator: '编辑归纳；公告训练阶段及模型卡 Evaluations', text: '用相同输入记录两版行为差异时，应分别说明提示格式、采样方法、运行配置与评价标准。原始续写不等于能遵守聊天指令；看到行为差异也不能单凭这组对照归因到某一个训练步骤。', editorial: true, sourceIds: ['inkling2-mini-base-announcement', 'inkling2-mini-base-card'] },
  ],
  recommendedResources: [
    { id: 'inkling2-mini-base-training-reading', title: 'Inkling 2 Mini Base', creator: 'Thinking Machines Lab', kind: 'article', url: announcement, checkedAt, match: '从训练阶段示意入手，理解基座、后训练助手和 Tinker 用途的区别。', locator: 'Phases of training → What is a base model?', scopeNote: '厂商解释与研究动机；不当作独立评测。' },
  ],
}];
