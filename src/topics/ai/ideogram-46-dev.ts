import type { Entity, Source, TimelineEvent } from './types';

const date = '2026-12-09';
const checkedAt = '2026-12-10';
const card = 'https://huggingface.co/ideogram-ai/Ideogram-4.6-dev';
const repo = 'https://github.com/ideogram-oss/ideogram4.6';
const comfy = 'https://github.com/Comfy-Org/workflow_templates/blob/main/templates/image_ideogram_4_6_image_edit.json';

export const ideogramDevSources: Source[] = [
  { id: 'ideogram-46-dev-release', title: 'Ideogram 4.6 Dev: Open-Weights Image Editing Model', publisher: 'Ideogram', url: 'https://ideogram.ai/models/4.6-dev/', type: '官方公告', publishedAt: date, checkedAt, locator: 'Release date；Model specs；FAQ / commercial use' },
  { id: 'ideogram-46-hosted', title: 'Ideogram 4.6: AI Image Editing Model and API', publisher: 'Ideogram', url: 'https://ideogram.ai/models/4.6', type: '官方文档', publishedAt: '2026-11-19', checkedAt, locator: 'Release date；Generate and Precise Edit' },
  { id: 'ideogram-46-dev-card', title: 'Ideogram 4.6 Dev 模型卡', publisher: 'Ideogram · Hugging Face', url: card, type: '官方文档', checkedAt, locator: 'Model Zoo；Quantized weights；License' },
  { id: 'ideogram-46-dev-files', title: 'Ideogram 4.6 Dev 权重目录', publisher: 'Ideogram · Hugging Face', url: card + '/tree/main', type: '官方文档', checkedAt, locator: 'Files xet；权重文件目录与许可标签' },
  { id: 'ideogram-46-dev-code', title: 'Ideogram 4.6 Dev 推理代码及说明', publisher: 'Ideogram · GitHub', url: repo, type: '官方文档', checkedAt, locator: 'Quick Start；Model Zoo；Diffusers；License' },
  { id: 'ideogram-46-dev-comfy', title: 'Ideogram 4.6 图像编辑工作流模板', publisher: 'Comfy-Org · GitHub', url: comfy, type: '官方文档', checkedAt, locator: 'Model Links；Model Storage Location；节点连接' },
];

export const ideogramDevEntities: Entity[] = [{
  id: 'ideogram', name: 'Ideogram', type: 'family', company: 'Ideogram',
  description: '同名厂商的图像生成与编辑模型家族；托管服务与自部署 Dev 版本分别记录。',
  tags: ['图像生成', '图像编辑', '开放权重'], sourceIds: ['ideogram-46-hosted', 'ideogram-46-dev-card'],
}];

export const ideogramDevEvents: TimelineEvent[] = [{
  id: 'ideogram-46-dev-weights', date, dateLabel: '2026年12月9日（厂商发布页日期）',
  title: 'Ideogram 4.6 Dev 发布可下载权重：本地编辑与托管 API 分开',
  summary: 'Ideogram 发布 93 亿参数 Dev 模型供自部署，支持用文字指令和参考图编辑，也能从文本生成图像。厂商已列出多种权重文件，不是仅公布开放计划。',
  significance: '编辑分析：本地推理可让团队自行控制素材处理链路和批量工作流；是否适合替换托管接口，要分别检验输出、设备成本与许可。',
  limitation: '代码 Apache 2.0 不等于权重 Apache 2.0。权重有单独许可与访问条款；托管版与自部署版不保证同样结果。本站未下载全量权重或执行推理。',
  tracks: ['models'], company: 'Ideogram', entityIds: ['ideogram'], kind: '模型发布', milestone: false,
  sourceIds: ideogramDevSources.map(s => s.id), announcementGroup: 'ideogram-46-dev',
  tags: ['图像编辑', '参考图', '开放权重', 'ComfyUI', '4K'],
  change: {
    baseline: '2026年11月19日发布的托管 Ideogram 4.6',
    improvements: ['新增可自行部署的 Dev 权重及参考推理实现', '官方列出 BF16、FP8、NF4 三种精度选项；Comfy-Org 另提供图像编辑工作流'],
    tradeoffs: '量化减少下载与显存负担，但有画质取舍；官方参考实现注明 Diffusers 对应 BF16，而非所有格式。',
    evidence: '厂商报告', sourceIds: ['ideogram-46-dev-release', 'ideogram-46-dev-code'],
  },
  details: [
    { label: '两次发布，不共用版本承诺', text: '11 月 19 日是托管 4.6 的日期，12 月 9 日是 Dev 权重的日期。自部署代码支持文字和参考图，并标明输出总像素上限为 4096×4096；这不是所有长宽都支持的意思。相同指令和参考图在托管产品与本地实现中可能给出不同结果。', sourceIds: ['ideogram-46-hosted', 'ideogram-46-dev-release', 'ideogram-46-dev-code'], locator: '两个官方发布日期；Quick Start 的分辨率与托管差异说明' },
    { label: '权重文件已列出，获取与许可有条件', text: '官方文件目录可见权重相关文件。参考仓库列出约 38 GB（BF16）、21 GB（FP8）、14 GB（NF4）的下载体积；这不是最低显存。权重不是 Apache 2.0：发布页 FAQ 说明年收入低于 100 万美元（计入关联方）的商业使用有条件，代雇主或客户使用也需核对，对外提供 API 或托管服务需另行协议。以权重协议正文为准。', sourceIds: ['ideogram-46-dev-release', 'ideogram-46-dev-files', 'ideogram-46-dev-code'], locator: 'FAQ；Hugging Face Files；Model Zoo / License' },
    { label: '编辑分析：先量同一处改动，再选部署', editorial: true, text: '先以一张可用的合成海报做两轮编辑：第一轮只改价格，第二轮只换背景色。分别检查字号和文字有没有变化、未选区域是否漂移，别用单张好图替代连续编辑测试。对外开放功能前，还要独立核对权重使用条款与端到端成本。这里是验收建议，不是实测。', sourceIds: ['ideogram-46-dev-card', 'ideogram-46-dev-comfy'], locator: '模型输入与编辑示例；ComfyUI 模板的参考图及采样节点' },
  ],
  recommendedResources: [{
    id: 'ideogram-46-comfy-edit-workflow', title: 'Ideogram 4.6 图像编辑工作流模板', creator: 'Comfy-Org',
    series: 'GitHub · ComfyUI 官方工作流模板', kind: 'article', url: comfy, checkedAt,
    match: '顺着参考图输入、模型与编码器文件、采样和输出节点，理解本地部署需要哪些组件。',
    locator: 'Model Links；Model Storage Location；工作流节点定义',
    scopeNote: '另列作技术延伸；未下载权重、执行该工作流或验证显存表现。',
  }],
}];
