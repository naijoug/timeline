import type { Source, TimelineEvent } from './types';

const checkedAt = '2026-12-11';
const release = 'https://help.aliyun.com/zh/model-studio/newly-released-models';
const model = 'https://help.aliyun.com/zh/model-studio/qwen-audio-3-1-understanding';
const api = 'https://help.aliyun.com/zh/model-studio/qwen-audio-understanding-http-api';

export const qwenAudioSources: Source[] = [
  { id: 'qwen-audio-31-release-log', title: '百炼模型上架与更新', publisher: '阿里云百炼', url: release, type: '官方文档', language: '简体中文', checkedAt, locator: '华北2（北京）2026-12-08，qwen-audio-3.1-understanding' },
  { id: 'qwen-audio-31-model-card', title: 'Qwen-Audio-3.1-Understanding 模型详情', publisher: '阿里云百炼', url: model, type: '官方文档', language: '简体中文', checkedAt, locator: '模型能力、北京与新加坡上下文限制、调用方式' },
  { id: 'qwen-audio-31-http-api', title: 'Qwen-Audio-Understanding HTTP API 参考', publisher: '阿里云百炼', url: api, type: '官方文档', language: '简体中文', checkedAt, locator: '请求内容 input_audio、流式输出与返回示例' },
];

export const qwenAudioEvents: TimelineEvent[] = [{
  id: 'qwen-audio-31-understanding', date: '2026-12-08', dateLabel: '2026年12月8日（百炼北京地区上架记录）',
  title: 'Qwen-Audio-3.1-Understanding 上架百炼：转写、分角色与音频问答',
  subtitle: '文本与音频输入 · 文本输出 · 托管 HTTP API',
  summary: '阿里云百炼把多人分角色转写、环境声和音乐理解列入同一个音频语言模型，并提供可提交录音和文本指令的 HTTP 接口。',
  significance: '编辑总结：除了把人说的话写下来，开发者还可以用同一个接口追问录音中听到了什么；逐字转写、角色归属和声音解释仍是不同任务，应分别验收。',
  limitation: '日期仅指北京地区上架日志。模型页也列出新加坡配置，但不据此推定两地同日开放。已核对托管 API 文档，未调用付费接口，未核实可下载权重；增量文本输出不是实时双向语音。',
  company: '阿里巴巴', kind: '模型 API 上架', tracks: ['models'], entityIds: ['qwen'],
  sourceIds: qwenAudioSources.map(source => source.id), tags: ['音频理解', '语音转写', '多人录音'], milestone: false,
  change: {
    baseline: '只做语音识别的转写接口（能力对照，不是同系列版本差分）',
    improvements: ['一项托管接口接收录音与自然语言指令', '在转写外提供说话角色区分及环境声、音乐问答'],
    tradeoffs: '输出为文字；未核实角色识别准确率、跨地域上线时刻或开放权重，不替代双向实时语音接口。',
    evidence: '厂商报告', sourceIds: ['qwen-audio-31-model-card', 'qwen-audio-31-http-api'],
  },
  details: [
    { label: '上架与地域', text: '百炼的北京地区模型动态把这次上架记为12月8日；模型页列出北京和新加坡的64K上下文配置。这是托管服务的可用性文档，不是模型权重发布或独立的可用性实测。', sourceIds: ['qwen-audio-31-release-log', 'qwen-audio-31-model-card'], locator: '北京上架日志与分地域模型配置' },
    { label: '接口输出是文字，不是语音', text: '接口接受文本指令与音频；音频通过公网可读取的地址或 Base64 Data URI 提交。开启增量模式时分批返回文字。它与上架日志中单列的实时语音对话模型不是同一个接口。', sourceIds: ['qwen-audio-31-http-api', 'qwen-audio-31-release-log'], locator: 'HTTP 请求与增量输出；上架日志的实时语音项目' },
    { label: '编辑分析：把转写、角色和声音事件分开打分', text: '可用一段带两人交替发言、有背景音乐的授权短录音，分别检查逐字稿、说话角色和声音事件，再人工复核不确定片段。不能把分角色标签当作身份识别，也不要把生成式问答当作逐字记录。', editorial: true, sourceIds: ['qwen-audio-31-model-card', 'qwen-audio-31-http-api'], locator: '能力描述与普通／增量返回；编辑验收建议' },
  ],
  recommendedResources: [{
    id: 'qwen-audio-31-api-reading', title: 'Qwen-Audio-Understanding HTTP API 参考', creator: '阿里云百炼', series: '阿里云帮助中心', kind: 'article',
    url: api, checkedAt, match: '对读同一音频请求的普通返回和增量返回，核对实际接入边界。',
    scopeNote: '厂商示例用于理解协议，不是第三方评测或实际调用记录。', locator: '请求参数、输出示例、增量流式调用',
  }],
}];
