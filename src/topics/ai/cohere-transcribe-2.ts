import type { Entity, Source, TimelineEvent } from './types';

const date = '2026-12-07', checkedAt = '2026-12-09';
const announcement = 'https://cohere.com/blog/transcribe-2';
const card = 'https://huggingface.co/CohereLabs/cohere-transcribe-2.0';
const nano = card + '-nano';
const docs = 'https://docs.cohere.com/docs/transcribe';
export const cohereTranscribeSources: Source[] = [
  { id: 'transcribe-2-announcement', title: 'Introducing Transcribe 2', publisher: 'Cohere', url: announcement, type: '官方公告', publishedAt: date, checkedAt, locator: '发布日期；Key takeaways；Throughput and efficiency；Availability' },
  { id: 'transcribe-2-changelog', title: 'Announcing Cohere Transcribe 2 and Transcribe 2 Nano', publisher: 'Cohere', url: 'https://docs.cohere.com/v2/changelog', type: '官方文档', checkedAt, locator: 'December 7, 2026 发布条目' },
  { id: 'transcribe-2-card', title: 'Cohere Transcribe 2 · 模型卡', publisher: 'Cohere Labs · Hugging Face', url: card, type: '官方文档', checkedAt, locator: 'Apache 2.0；模型规格；Results；Strengths and Limitations' },
  { id: 'transcribe-2-nano-card', title: 'Cohere Transcribe 2 Nano · 模型卡', publisher: 'Cohere Labs · Hugging Face', url: nano, type: '官方文档', checkedAt, locator: '450M；Apache 2.0；本地运行、词级时间戳及局限' },
  { id: 'transcribe-2-nano-files', title: 'Cohere Transcribe 2 Nano · 权重文件目录', publisher: 'Cohere Labs · Hugging Face', url: nano + '/tree/main', type: '官方文档', checkedAt, locator: 'Files：model.safetensors 与配置文件；查看目录，未下载全量权重' },
  { id: 'transcribe-2-docs', title: 'Cohere Transcribe Speech Recognition Models', publisher: 'Cohere', url: docs, type: '官方文档', checkedAt, locator: 'Model details；New capabilities；Limitations；Availability' },
];
export const cohereTranscribeEntities: Entity[] = [{
  id: 'cohere-transcribe', name: 'Cohere Transcribe', type: 'family', company: 'Cohere',
  description: '面向语音转文字、字幕制作与音频文本对齐的模型家族，不是 Command 语言模型的变体。',
  tags: ['ASR', '语音识别', '字幕', '开放权重'], sourceIds: ['transcribe-2-docs', 'transcribe-2-card'],
}];
export const cohereTranscribeEvents: TimelineEvent[] = [{
  id: 'cohere-transcribe-2-release', date, dateLabel: '2026年12月7日（官方公告及更新日志）',
  title: 'Cohere Transcribe 2 与 Nano：开放语音转录和词级时间戳',
  summary: 'Cohere 发布 20 亿和 4.5 亿参数两款语音识别模型，覆盖 14 种语言（含普通话），将词级时间戳与转录合在同一模型中；同时提供开放权重与自家 API。',
  significance: '编辑解读：字幕流程不必先转录再调用独立对齐模型；Nano 为本地运行和批处理提供较轻选择，但单词在何时说出与由谁说出仍是两件事。',
  limitation: '不提供说话人区分或语音翻译。开源许可证不等于托管 API 免费、无限额或所有设备均能实时处理。未调用 API 或运行权重。',
  tracks: ['models'], company: 'Cohere', entityIds: ['cohere-transcribe'],
  sourceIds: cohereTranscribeSources.map(s => s.id), kind: '模型发布', milestone: false,
  announcementGroup: 'cohere-transcribe-2', tags: ['语音识别', 'ASR', '普通话', '字幕', '时间戳', '开放权重'],
  change: {
    baseline: '初代 Cohere Transcribe（cohere-transcribe-03-2026）',
    improvements: ['新增词级起止时间、自动语言识别及逐字/清稿两种模式', 'Nano 保留同系列功能，参数由 20 亿降为 4.5 亿'],
    tradeoffs: '识别准确率与处理吞吐取决于语种、音频和硬件；时间戳不识别说话人，清稿不适合作为逐字引述。',
    evidence: '厂商报告', sourceIds: ['transcribe-2-announcement', 'transcribe-2-docs'],
  },
  details: [
    { label: '同一公告，两种规模', text: '官方博客与更新日志都标 12 月 7 日；不据此推断权重首次公开的精确时刻。两份模型卡标注 Apache 2.0，Nano 文件目录可见模型权重；没有下载完整文件或实测推理。Cohere API 另有自己的访问与速率规则。', sourceIds: ['transcribe-2-announcement', 'transcribe-2-changelog', 'transcribe-2-card', 'transcribe-2-nano-files', 'transcribe-2-docs'], locator: '公告与更新日志日期；模型卡许可；权重文件目录；Availability' },
    { label: '时间戳、稿件与说话人', text: '普通话在 14 种支持语言之列。API 可请求词级起止时刻，也可选 verbatim（保留口头重复与填充词）或 clean（清稿）；说话人区分和翻译需要另一步。托管上传的文件大小上限为 25 MB，此限制不应套用到本地部署。', sourceIds: ['transcribe-2-docs', 'transcribe-2-nano-card'], locator: 'Model details；New capabilities；Limitations' },
    { label: '厂商评测的比较范围', text: 'Nano 模型卡列出的英语榜单 7 个公共测试集词错误率为 5.22%，标准版为 4.39%，初代为 6.26%。这是该版本英语测试集的比较，不是普通话、多人访谈或手机速度的证据，也不是单次 API 延迟。', sourceIds: ['transcribe-2-nano-card', 'transcribe-2-announcement'], locator: 'Results：Open ASR Leaderboard, 7 public sets；Throughput and efficiency' },
    { label: '编辑分析：先验收字幕，再换整条链路', editorial: true, text: '用同一段经过授权的普通话访谈比较两个模型，分开看专有名词、字幕时间边界和换人时的切分。建议先用 verbatim 保留口语细节再做字幕修订；若仍需说话人标签，保留原有区分步骤。这里是验收建议，不是本站实测结论。', sourceIds: ['transcribe-2-docs', 'transcribe-2-nano-card'], locator: 'Model details；Transcript modes；Limitations' },
  ],
  recommendedResources: [{
    id: 'transcribe-2-nano-serving-reading', title: 'Transcribe 2 Nano：本地运行和服务部署', creator: 'Cohere Labs', series: 'Hugging Face · 官方模型卡', kind: 'article', url: nano, checkedAt,
    match: '对照本地 Transformers 与批量 vLLM 路径，理解词级时间戳为何要与纯转录吞吐分开测。',
    locator: 'Usage → Serving and high-throughput inference → Strengths and Limitations',
    scopeNote: '厂商发布资料，未下载安装包、下载完整权重或执行演示；不将服务器吞吐推为手机表现。',
  }],
}];
