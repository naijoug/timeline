import { ideogramDevEvents } from './ideogram-46-dev';
import { cohereTranscribeEvents } from './cohere-transcribe-2';
import { deepseekAppApiEvents } from './deepseek-app-api';
import { geminiHydrogenEvents } from './gemini-hydrogen-release';
import { claudeMeetingsNov12Events } from './claude-meetings-nov12';
import { h3ImageEvents } from './minimax-h3-image';
import { claudeWorkspaceNov10Events } from './claude-workspace-nov10';
import { googleNov10Events } from './google-nov10';
import { ernieEvolveEvents } from './ernie-evolve-research';
import { groot2Events } from './groot2-research';
import { tpu8Events } from './tpu8-system-configurations';
import { museEmberEvents } from './muse-ember-release';
import { seedream55Events } from './seedream-55-release';
import { claude52Events } from './claude-52-release';
import { qwenworkEvents } from './qwenwork-2-release';
import { agentMemoryEvents } from './agent-memory-components';
import { museSpecializedEvents } from './muse-specialized';
import { cryptanalysisEvents } from './deepmind-cryptanalysis';
import { inkling2SmallEvents } from './inkling2-small-release';
import { teammatesEvents } from './perplexity-teammates';
import { images26Events } from './images-26-release';
import { geminiOmni12Events } from './gemini-omni-12-release';
import { ernie55BaseEvents } from './ernie-55-base-release';
import { gpt6CyberEvents } from './gpt6-cyber-release';
import { kimiK31WeightEvents } from './kimi-k31-weights';
import { hy4Events } from './hy4-release';
import { hyplmEvents } from './hyplm-flash-release';
import { antigravityScienceEvents } from './antigravity-science';
import { sensenova68Events } from './sensenova-68-flash';
import { hydrogenEvents } from './hydrogen-release';
import { enrichGemini25Lifecycle } from './gemini-25-lifecycle';
import { longcat25Events } from './longcat-25-api';
import { monitoringEvents } from './misalignment-monitoring';
import { mistralLarge4Events } from './mistral-large4-weights';
import { agenticWorkflowEvents } from './agentic-workflows-ga';
import { carbonFusionEvents } from './carbon-fusion-release';
import { verified2026Events } from './verified-2026';
import type { TimelineEvent, Track } from './types';
import { globalEvents } from './global';
import { releaseEvents } from './releases';
import { instructionEvents, enrichInstructionEvent } from './instruction-following';
import { historicalEvents, enrichHistoricalEvent } from './historical-milestones';
import { recentEvents } from './recent-updates';

export function entry(id: string, date: string, title: string, summary: string, significance: string, sourceIds: string[], entityIds: string[], tracks: Track[], extra: Partial<TimelineEvent> = {}): TimelineEvent {
  return { id, date, title, summary, significance, sourceIds, entityIds, tracks, tags: [], milestone: false, kind: '研究进展', limitation: '此条目记录特定历史事件，不代表该方向的唯一源头。', ...extra };
}
const baseEvents: TimelineEvent[] = [
  ...globalEvents,
  ...releaseEvents,
  entry('formal-neuron', '1943-12', '神经元，被写成数学逻辑', 'McCulloch 与 Pitts 用数学逻辑描述简化的神经活动，为人工神经网络提供早期形式模型。', '把关于大脑的想象变成可以分析的计算问题。', ['mcculloch'], ['neural-networks'], ['history', 'methods'], { milestone: true, subtitle: 'A logical calculus of nervous activity', tags: ['理论基础'], limitation: '这是高度简化的形式模型，不能等同于真实大脑。' }),
  entry('turing-test', '1950-10', '机器能思考吗？', '图灵在《Computing Machinery and Intelligence》中讨论模仿游戏，以可观察的交互重新组织机器智能的问题。', '让关于智能的讨论进入可以设计实验的领域。', ['turing', 'turing-original-scan'], [], ['history'], { milestone: true, subtitle: 'Computing Machinery and Intelligence', tags: ['思想起点'], kind: '论文发表', limitation: '通过对话表现判断智能存在边界，也不等于证明机器拥有意识。' }),
  entry('logic-theorist', '1955', 'Logic Theorist：用程序证明定理', 'Newell、Simon 和 Shaw 开始研制 Logic Theorist，探索通过搜索与启发式方法完成符号推理。', '早期 AI 开始处理超出数值计算的推理任务。', ['chm'], ['symbolic-ai'], ['history', 'methods'], { tags: ['符号推理'] }),
  entry('dartmouth-proposal', '1955-08-31', '“人工智能”出现在研究提案中', '达特茅斯夏季研究项目提案提出，尝试用机器模拟学习与智能的各个方面。', '为随后研究活动提出名称和议题。', ['dartmouth'], ['symbolic-ai'], ['history'], { kind: '研究提案', tags: ['学科起点'] }),
  entry('dartmouth-workshop', '1956', '人工智能，成为一个研究领域', '研究者在达特茅斯举行夏季研究项目，讨论机器如何模拟智能。', '不同研究方向围绕 AI 这一名称逐渐形成共同议程。', ['dartmouth-history', 'dartmouth'], ['symbolic-ai'], ['history'], { milestone: true, dateLabel: '1956 年夏', subtitle: 'Dartmouth Summer Research Project', tags: ['学科起点'], kind: '研究活动', limitation: '1955 年是提案时间；研究项目在 1956 年夏季进行。' }),
  entry('lisp', '1958', 'LISP 为符号计算提供语言', 'John McCarthy 在 MIT 开发 LISP，用列表组织程序与数据。', '成为符号 AI 研究的重要编程工具。', ['chm'], ['symbolic-ai'], ['history', 'methods'], { tags: ['编程语言'] }),
  entry('dendral', '1965', 'DENDRAL：让程序使用专家知识', '斯坦福团队用规则和领域知识帮助分析分子结构。', '展示了在明确领域中编码专业知识的价值。', ['chm'], ['symbolic-ai'], ['history'], { milestone: true, tags: ['专家系统'], limitation: '能力依赖特定领域的知识与规则，不能直接推广到所有问题。' }),
  entry('eliza', '1966', 'ELIZA 让人开始与程序交谈', 'Joseph Weizenbaum 的 ELIZA 通过规则和关键词替换模拟对话。', '使自然语言交互及人对机器的拟人化成为可感知的问题。', ['chm'], ['symbolic-ai'], ['history', 'products'], { milestone: true, tags: ['人机交互'], limitation: '语言上的回应不等于理解；ELIZA 的机制是规则匹配。' }),
  entry('shakey', '1970', 'Shakey：从感知到规划再到行动', 'SRI 的 Shakey 将传感、规划和移动控制结合，探索机器人在环境中执行任务。', '连接了 AI 的推理能力和物理世界。', ['chm'], ['agent'], ['history'], { milestone: true, tags: ['机器人'], limitation: '条目日期依据博物馆年表，项目研发跨越多年。' }),
  entry('backprop', '1986-10-09', '通过误差，让神经网络学习', 'Rumelhart、Hinton 与 Williams 发表反向传播相关论文，展示网络内部表示如何随训练形成。', '帮助推动多层神经网络的研究与应用。', ['backprop'], ['neural-networks'], ['history', 'methods'], { milestone: true, tags: ['训练方法'], limitation: '这篇论文是重要传播节点，不是反向传播思想的唯一或最早起源。' }),
  entry('fifth-generation', '1992', '第五代计算机计划走向终点', '日本第五代计算机项目的结束，成为早期宏大 AI 计划遭遇现实限制的代表事件。', '理解 AI 历史也需要看到预期、资金和实际能力之间的落差。', ['chm'], ['symbolic-ai'], ['history'], { milestone: true, tags: ['历史转折'], limitation: '不能用一个项目的结束代表整个 AI 领域停止发展。' }),
  entry('deep-blue', '1997-05', '深蓝战胜国际象棋世界冠军', 'IBM 深蓝在六局系列赛中战胜卡斯帕罗夫。', '专门任务中的机器能力，进入大众视野。', ['deep-blue'], [], ['history'], { milestone: true, company: 'IBM', tags: ['博弈'], limitation: '深蓝是专用棋类系统，这场胜利不代表通用智能。' }),
  entry('stanley', '2005', 'Stanley 赢得无人驾驶挑战赛', '斯坦福的 Stanley 在 DARPA Grand Challenge 中自主完成沙漠路线。', '展示感知、决策与控制集成的进展。', ['chm'], ['agent'], ['history'], { milestone: true, tags: ['自动驾驶'], limitation: '赛事环境与日常开放道路并不相同。' }),
  entry('watson', '2011-02', 'Watson 在问答竞赛中获胜', 'IBM Watson 战胜 Jeopardy! 的两位顶尖选手，处理自然语言题目并给出回答。', '展示知识检索、语言处理和候选答案评估的结合。', ['watson'], [], ['history', 'products'], { milestone: true, company: 'IBM', tags: ['自然语言'] }),
  entry('alexnet', '2012', '深度学习的视觉转折点', 'AlexNet 相关论文展示深层卷积网络在图像分类中的表现。', '数据、GPU 和神经网络的组合成为新的研究动力。', ['alexnet'], ['neural-networks'], ['history', 'methods'], { milestone: true, subtitle: 'ImageNet · AlexNet', tags: ['计算机视觉'], limitation: '这里记录论文年份；图像分类表现不等同于通用视觉理解。' }),
  entry('alphago', '2016-03', 'AlphaGo 以 4:1 战胜李世石', '深度神经网络与搜索结合，在围棋比赛中展示了新的机器能力。', '让学习、搜索与复杂决策的结合被广泛关注。', ['alphago'], ['neural-networks'], ['history'], { milestone: true, company: 'Google', tags: ['强化学习', '博弈'], limitation: '比赛成绩属于明确规则下的特定任务。' }),
  entry('transformer', '2017-06-12', 'Attention Is All You Need', 'Transformer 以注意力机制组织序列处理，不再依赖循环或卷积作为核心结构。', '为后来语言模型的规模化发展提供重要架构基础。', ['transformer'], ['transformer'], ['history', 'methods'], { milestone: true, subtitle: 'Transformer 架构', tags: ['架构'], kind: '论文首发', company: 'Google', limitation: '日期是 arXiv 首次提交日，不能与会议出版日期混用。' }),
  entry('react', '2022-10-06', 'ReAct：把推理与行动放进同一循环', '研究者让语言模型交替生成推理和行动，并利用环境返回的信息调整后续步骤。', '为工具使用 Agent 提供有代表性的研究范式。', ['react'], ['agent', 'loop', 'prompt'], ['history', 'methods'], { milestone: true, tags: ['工具使用', '反馈循环'], kind: '论文首发' }),
  entry('chatgpt', '2022-11-30', 'ChatGPT 向公众开放', 'OpenAI 发布 ChatGPT 研究预览，让大众通过连续对话使用生成式 AI。', '自然语言成为普通人接触大模型的新入口。', ['chatgpt'], [], ['history', 'products'], { milestone: true, company: 'OpenAI', kind: '研究预览', tags: ['对话产品'], limitation: '流畅的回答仍可能包含事实错误。' }),
  entry('effective-agents', '2024-12-19', '工作流与 Agent，有了清晰的区分', 'Anthropic 分享常见 Agent 系统模式，区分预定义流程与根据反馈动态决定行动的系统。', '提供讨论 Agent 架构的共同语言。', ['agents'], ['agent', 'loop', 'prompt'], ['methods'], { company: 'Anthropic', kind: '工程文章', tags: ['系统设计'], limitation: '文章总结实践模式，不意味着 Agent 在这一天被发明。' }),
  entry('deepseek-r1', '2025-01-20', 'DeepSeek-R1 发布', 'DeepSeek 推出 R1 推理模型及蒸馏模型，公开模型权重和研究材料。', '让推理模型的研究和部署有了更多公开选择。', ['r1'], ['deepseek'], ['history', 'models'], { milestone: true, company: 'DeepSeek', kind: '模型发布', tags: ['推理', '开放权重'], change: { baseline: 'R1 系列首次发布', improvements: ['围绕推理任务训练与评估', '提供不同规模的蒸馏模型'], tradeoffs: '不同蒸馏版本能力和部署需求不同；不能用单一分数代表整个系列。', evidence: '厂商报告', sourceIds: ['r1'] } }),
  entry('sonnet-3-7', '2025-02-24', 'Claude 3.7 Sonnet：可调节的思考', '同一模型支持快速回答和 extended thinking，开发者可以设置思考预算。', '把回答质量、耗时和计算预算之间的选择交给使用者。', ['sonnet37'], ['claude'], ['models'], { company: 'Anthropic', kind: '模型发布', announcementGroup: 'claude-feb-2025', tags: ['推理', '编程'], change: { baseline: 'Claude 3.5 Sonnet', improvements: ['可选 extended thinking 模式', '官方报告编程与前端开发能力改善'], tradeoffs: '更长的思考使用更多时间与输出 token；不能假定所有任务都需要它。', evidence: '厂商报告', sourceIds: ['sonnet37'] } }),
  entry('claude-code-preview', '2025-02-24', 'Claude Code 进入终端', 'Anthropic 推出 Claude Code 的有限研究预览，能读取代码、编辑文件和运行测试。', '编码助手开始承担完整的工程任务。', ['sonnet37'], ['claude-code', 'agent'], ['history', 'products'], { milestone: true, company: 'Anthropic', kind: '研究预览', announcementGroup: 'claude-feb-2025', tags: ['编码'] }),
  entry('sonnet-4', '2025-05-22', 'Claude Sonnet 4 发布', 'Anthropic 推出 Sonnet 4，报告编程、推理和指令遵循能力的改进。', '模型演进开始更明确地围绕真实 Agent 工作流衡量。', ['claude4'], ['claude'], ['models'], { company: 'Anthropic', kind: '模型发布', announcementGroup: 'claude-may-2025', tags: ['编程', '工具使用'], change: { baseline: 'Claude 3.7 Sonnet', baselineEventId: 'sonnet-3-7', improvements: ['支持 extended thinking 中使用工具', '支持并行工具调用', '官方报告指令遵循与编程改善'], tradeoffs: '官方各评测的工具配置、推理预算与样本范围不同，不能直接归结为统一提升比例。', evidence: '厂商报告', sourceIds: ['claude4'] } }),
  entry('opus-4', '2025-05-22', 'Claude Opus 4 聚焦长任务', 'Anthropic 发布 Opus 4，强调复杂编程和长时间 Agent 工作流。', '长任务中的持续性成为模型发布的重要评估维度。', ['claude4'], ['claude'], ['models'], { company: 'Anthropic', kind: '模型发布', announcementGroup: 'claude-may-2025', tags: ['长任务', '编程'], change: { baseline: '此前 Claude Opus 系列', improvements: ['支持混合推理与工具使用', '官方报告长任务中的持续表现改善'], tradeoffs: '发布时 Opus 与 Sonnet 的价格档位不同，不能只比较能力而忽略成本。', evidence: '厂商报告', sourceIds: ['claude4'] } }),
  entry('claude-code-ga', '2025-05-22', 'Claude Code 正式开放', 'Claude Code 从研究预览进入正式可用，并扩展 IDE 与 GitHub 工作流集成。', '把 Agent 工作流接入开发者已有的工具。', ['claude4'], ['claude-code'], ['products'], { company: 'Anthropic', kind: '正式开放', announcementGroup: 'claude-may-2025', tags: ['编码', 'IDE'] }),
  entry('skills-introduction', '2025-10-16', 'Agent Skills：把专业经验装进文件夹', 'Anthropic 提出按需加载的 Skills，将指令、脚本与资源组织成可复用能力。', '把专业知识与 Agent 的通用运行能力分开维护。', ['skills'], ['skills', 'agent', 'claude-code'], ['history', 'methods', 'products'], { milestone: true, company: 'Anthropic', kind: '方案发布', tags: ['能力复用'] }),
  entry('long-running-harness', '2025-11-26', '让 Agent 跨越多次会话继续工作', 'Anthropic 用初始化、进度记录和逐步实现等机制组织长任务。', '任务的连续性需要模型之外的状态与执行设计。', ['harness'], ['harness', 'context', 'loop'], ['methods'], { company: 'Anthropic', kind: '工程文章', tags: ['长任务'], limitation: '工程文章的发布日期不代表 Harness 概念的诞生日。' }),
  entry('manus-1-6', '2025-12-15', 'Manus 1.6 扩展创作与开发', 'Manus 发布 Max Agent 更新、移动开发与 Design View。', '通用任务 Agent 开始提供针对具体工作类型的交互环境。', ['manus16'], ['manus'], ['products'], { company: 'Manus', kind: '产品更新', tags: ['创作', '应用开发'] }),
  entry('skills-standard', '2025-12-18', 'Agent Skills 开放为标准', 'Anthropic 在发布文章中更新了 Agent Skills 开放标准的信息。', '使能力包在不同实现之间的可移植性成为明确目标。', ['skills'], ['skills'], ['methods'], { company: 'Anthropic', kind: '标准开放', tags: ['开放标准'] }),
  entry('harness-design', '2026-03-24', '长任务 Harness 的进一步实践', 'Anthropic 介绍规划、生成与评估之间的协作，用结构化产物衔接长时间工作。', '把完成任务和验证结果作为同一系统的一部分。', ['harness-2026'], ['harness', 'loop'], ['methods'], { company: 'Anthropic', kind: '工程文章', tags: ['验证', '长任务'] }),
  entry('grok-bot-release', '2026-08-11', 'Grok Bot：持续工作的 AI 队友', '官方更新日志记录 Grok Bot 开放，提供持续云电脑、消息、审批与例行任务。', 'Agent 的工作从单次会话延伸到持续运行的环境。', ['grok-releases', 'grokbot'], ['grok-bot'], ['history', 'products'], { milestone: true, company: 'xAI', kind: '产品发布', tags: ['云电脑', '长期任务'] }),
  entry('muse-design', '2026-09', 'Muse 公开个人 Agent 的设计思路', 'Muse 的官方设计文章介绍长期目标、主动跟进与后台工作。', '个人 Agent 的交互开始围绕持续目标组织。', ['muse'], ['muse'], ['products'], { company: 'Meta', kind: '设计文章', tags: ['个人助理', '长期任务'], limitation: '来源只标注 2026 年 9 月，本条记录文章发表，不将其当作精确产品首发日。' }),
  entry('manus-2', '2026-09', 'Manus 2.0：框架与产品一起演进', '公告介绍 Cascade 框架、云电脑与事件触发自动化，并带来 Studio 与 Cue。', '同一次发布可以同时改变系统架构和多个产品。', ['manus2'], ['manus', 'harness'], ['history', 'products', 'methods'], { milestone: true, company: 'Manus', kind: '产品发布', announcementGroup: 'manus-2', tags: ['框架', '自动化'], limitation: '页面显示 9 月 28 日；本版按已核查的月份收录，不填未经完整确认的日级日期。' }),
  entry('manus-studio', '2026-09', 'Manus Studio：人与 AI 共享工作空间', 'Manus 2.0 中的桌面应用升级为 Studio，提供面向创作与开发的专业环境。', '让用户能够在 Agent 生成的成果上继续直接编辑。', ['manus2'], ['manus-studio', 'manus'], ['products'], { company: 'Manus', kind: '产品形态更新', announcementGroup: 'manus-2', tags: ['协作创作'] }),
  entry('cue-release', '2026-09', 'Cue：拥有独立身份的个人 Agent', 'Manus 发布独立应用 Cue，介绍电话、邮箱、钱包与电脑等 Agent 身份能力。', 'Agent 被组织为能够长期承担角色的独立协作者。', ['manus2', 'cue'], ['cue'], ['products'], { company: 'Manus', kind: '抢先体验', announcementGroup: 'manus-2', tags: ['个人助理', '多 Agent'], limitation: '发布公告说明 Cue 处于抢先体验，不同平台的可用状态可能不同。' }),
];

baseEvents.push(
  entry('mcp-standard', '2024-11-25', 'MCP：为模型连接外部世界', 'Anthropic 开放 Model Context Protocol，用统一协议连接 AI 应用、工具与数据。', '减少每种数据源都单独实现连接的重复工作。', ['mcp'], ['mcp', 'agent'], ['methods'], { company: 'Anthropic', kind: '协议发布', tags: ['开放协议', '工具连接'], limitation: 'MCP 解决连接问题，本身不是模型，也不决定 Agent 的执行策略。' }),
  entry('context-engineering', '2025-09-29', '上下文工程：管理模型看到的信息', 'Anthropic 总结如何管理指令、工具结果和历史信息，以支持多轮 Agent 工作。', '上下文的取舍成为运行系统的一部分。', ['context-engineering'], ['context', 'prompt', 'agent'], ['methods'], { company: 'Anthropic', kind: '工程文章', tags: ['上下文', '信息管理'] }),
  entry('tool-engineering', '2025-09-11', '工具设计也需要面向 Agent', 'Anthropic 分享工具接口、返回信息与评估的设计实践。', '工具描述和反馈质量影响 Agent 能否正确使用工具。', ['tool-engineering'], ['agent', 'harness'], ['methods'], { company: 'Anthropic', kind: '工程文章', tags: ['工具使用'] }),
  entry('multi-agent-research', '2025-06-13', '多 Agent 研究系统的实践', 'Anthropic 分享将研究工作分配给多个 Agent 的系统设计。', '探索并行工作与协调的收益和代价。', ['multi-agent'], ['agent', 'context'], ['methods'], { company: 'Anthropic', kind: '工程文章', tags: ['多 Agent', '研究'], limitation: '多 Agent 可能增加计算和协调成本，并不适合所有任务。' }),
  entry('managed-agents', '2026-04-08', '解耦 Harness 与执行环境', 'Anthropic 的 Managed Agents 工程文章讨论会话、运行循环与执行环境之间的边界。', '将模型策略和执行基础设施分别演进。', ['managed-agents'], ['harness', 'loop'], ['methods'], { company: 'Anthropic', kind: '工程文章', tags: ['运行框架', '云端执行'] }),
  entry('word2vec', '2013-01', '把词语放进向量空间', 'word2vec 相关论文研究高效学习词向量，让词语之间的联系可以在数值空间中表示。', '为语言任务提供可以复用的表示。', ['word2vec'], ['neural-networks'], ['methods', 'history'], { tags: ['语言表示'], kind: '论文首发' }),
  entry('vae', '2013-12-20', 'VAE：学习生成数据的隐空间', '变分自编码器研究如何有效学习带连续隐变量的概率生成模型。', '成为神经网络生成模型的一条重要路线。', ['vae'], ['generative', 'neural-networks'], ['methods', 'history'], { tags: ['生成模型'], kind: '论文首发' }),
  entry('gan', '2014-06-10', 'GAN：在对抗中学会生成', '生成器和判别器共同训练，一个生成样本，另一个尝试区分真实与生成数据。', '为高质量内容生成带来一种新的训练方式。', ['gan'], ['generative'], ['methods', 'history'], { milestone: true, tags: ['生成模型'], kind: '论文首发', limitation: '对抗训练存在稳定性与模式覆盖等问题。' }),
  entry('resnet', '2015-12-10', 'ResNet 让更深的网络更容易训练', '残差学习通过跳跃连接缓解深层网络的优化困难。', '网络深度可以更有效地转化为实际能力。', ['resnet'], ['neural-networks'], ['methods', 'history'], { tags: ['计算机视觉', '架构'], kind: '论文首发' }),
  entry('bert', '2018-10', 'BERT 推动语言预训练', 'BERT 用双向 Transformer 预训练获得语言表示，再适配不同任务。', '共享预训练模型成为语言任务的重要基础。', ['bert'], ['bert-family', 'transformer'], ['models', 'methods', 'history'], { milestone: true, company: 'Google', tags: ['语言理解'], kind: '论文首发', change: { baseline: '单向语言预训练及任务专用表示', improvements: ['通过掩码语言建模学习双向上下文表示', '预训练后适配多种语言理解任务'], tradeoffs: 'BERT 主要用于语言理解，不能直接当作自回归对话生成模型。', evidence: '论文报告', sourceIds: ['bert'] } }),
  entry('gpt3-paper', '2020-05', 'GPT-3：通过示例告诉模型任务', 'GPT-3 论文展示大规模语言模型在少样本提示下处理多种任务的能力。', '提示中的示例成为使用模型的重要方式。', ['gpt3'], ['gpt', 'prompt', 'transformer'], ['models', 'methods', 'history'], { milestone: true, company: 'OpenAI', tags: ['少样本学习'], kind: '论文首发', limitation: '论文日期不是 API 对所有用户开放的日期。', change: { baseline: 'GPT-2', baselineEventId: 'gpt-2', improvements: ['扩大模型规模', '通过上下文中的少量示例适应任务而不更新参数'], tradeoffs: '少样本效果依任务与提示而变，生成内容仍可能不准确。', evidence: '论文报告', sourceIds: ['gpt3'] } }),
  entry('rag-paper', '2020-05', 'RAG：先查资料，再生成回答', '研究者将检索模块与生成模型结合，处理依赖外部知识的任务。', '提供更新知识和追溯依据的一条工程路线。', ['rag'], ['rag', 'context'], ['methods'], { tags: ['检索增强'], kind: '论文首发', limitation: '检索到资料并不保证回答正确，仍需核查引用与结论。' }),
  entry('ddpm', '2020-06', '扩散模型：从噪声中恢复图像', 'DDPM 研究通过逐步去噪生成图像的方法。', '成为后来图像生成系统的重要技术路线。', ['ddpm'], ['generative'], ['methods', 'history'], { milestone: true, tags: ['扩散模型'], kind: '论文首发' }),
  entry('lora', '2021-06', 'LoRA：用更少参数适配大模型', 'LoRA 冻结预训练权重，并训练低秩矩阵来适配任务。', '降低微调过程中需要训练和保存的参数数量。', ['lora'], ['neural-networks'], ['methods'], { tags: ['参数高效微调'], kind: '论文首发', limitation: '节省可训练参数并不意味着所有部署成本都按同一比例降低。' }),
  entry('chain-of-thought', '2022-01', '思维链提示：给出中间步骤', '研究展示，通过含推理步骤的示例，可以改善大模型在部分复杂推理任务上的表现。', '提示工程开始关注问题分解与推理过程。', ['cot'], ['prompt'], ['methods'], { tags: ['推理', '提示方法'], kind: '论文首发', limitation: '生成的解释不一定忠实反映模型内部计算，也不保证答案正确。' }),
  entry('instructgpt', '2022-03', '用人类反馈训练指令模型', 'InstructGPT 论文研究如何结合示范数据与人类偏好，让语言模型更好地遵循指令。', '模型训练开始更直接地面向人的实际使用意图。', ['instructgpt'], ['alignment'], ['methods', 'history'], { company: 'OpenAI', tags: ['人类反馈'], kind: '论文首发' }),
  entry('toolformer', '2023-02', 'Toolformer：学习何时调用工具', '论文探索语言模型如何学习使用计算器、搜索等外部 API。', '模型的行动空间可以扩展到外部工具。', ['toolformer'], ['agent', 'loop'], ['methods'], { tags: ['工具使用'], kind: '论文首发' }),
  entry('dpo', '2023-05', 'DPO：直接从偏好数据优化', 'DPO 提出直接利用偏好数据训练语言模型的目标，简化部分偏好优化流程。', '为偏好训练提供另一种方法选择。', ['dpo'], ['alignment'], ['methods'], { tags: ['偏好优化'], kind: '论文首发' }),
  entry('cybernetics', '1948', '控制论连接反馈、控制与通信', 'Norbert Wiener 出版《Cybernetics》，讨论动物与机器中的控制与通信。', '提供理解反馈系统的早期思想背景。', ['chm'], ['loop'], ['history'], { tags: ['反馈', '理论基础'], kind: '著作出版' }),
  entry('shrdlu', '1968', 'SHRDLU 探索积木世界中的语言', 'Terry Winograd 开始围绕 SHRDLU 开展研究，将语言、推理与简单世界中的行动结合。', '让语言指令与环境状态建立可操作的联系。', ['chm'], ['symbolic-ai', 'agent'], ['history'], { tags: ['语言交互'], limitation: '1968 年记录研究开始；系统能力依赖受限的积木世界。' }),
  entry('stanford-cart', '1979', 'Stanford Cart 自主绕过障碍', 'Stanford Cart 借助视觉信息，在房间中绕过椅子等障碍。', '感知与移动规划开始在真实场景中结合。', ['chm'], ['agent'], ['history'], { tags: ['机器人'] }),
  entry('roomba', '2002', 'Roomba 将自主移动带入家庭', 'iRobot 推出 Roomba，把环境响应与清扫控制结合到消费产品中。', 'AI 相关技术开始承担日常重复工作。', ['chm'], [], ['history', 'products'], { tags: ['机器人', '家用产品'], kind: '产品发布', limitation: '自主清扫不是今天基于大语言模型的 Agent。' }),
  entry('checkers-solved', '2007', '计算机求解西洋跳棋', 'Chinook 团队报告，在双方完美博弈的情况下，西洋跳棋结果为和棋。', '展示搜索与计算在规则明确问题上的深度。', ['chm'], [], ['history'], { tags: ['博弈'], kind: '研究成果' }),
  entry('siri', '2011-10', 'Siri 成为 iPhone 的语音入口', 'Siri 随 iPhone 4S 作为内置功能发布，通过语音帮助用户查询和执行任务。', '自然语言助手进入随身设备。', ['chm'], [], ['history', 'products'], { company: 'Apple', tags: ['语音助手'], kind: '产品集成' }),
);

function model(id: string, date: string, title: string, family: string, company: string, source: string, baseline: string, improvements: string[], tradeoffs: string, baselineEventId?: string): TimelineEvent {
  return entry(id, date, title, improvements.join('；') + '。', '把版本变化放回具体任务、条件与证据中理解。', [source], [family], ['models'], {
    company, kind: '模型发布', tags: family === 'deepseek' ? ['开放模型', '推理'] : ['模型迭代'], limitation: tradeoffs,
    change: { baseline, baselineEventId, improvements, tradeoffs, evidence: source === 'v2' || source === 'v3' ? '论文报告' : '厂商报告', sourceIds: [source] },
  });
}
baseEvents.push(
  model('claude-2', '2023-07-11', 'Claude 2 发布', 'claude', 'Anthropic', 'claude2', '此前 Claude 版本', ['官方报告编程、数学和推理改善', '支持处理更长的输入材料'], '发布时间的能力与可用地区以原公告为准，不能代表今天的服务状态。'),
  model('claude-2-1', '2023-11-21', 'Claude 2.1：更长的上下文', 'claude', 'Anthropic', 'claude21', 'Claude 2', ['上下文窗口扩大到 200K token', '官方报告错误回答减少'], '长上下文容量不等于对每一处信息都同样可靠。', 'claude-2'),
  model('claude-3-sonnet', '2024-03-04', 'Claude 3 Sonnet 发布', 'claude', 'Anthropic', 'claude3', 'Claude 2.1', ['加入图像理解能力', '在模型家族中提供速度与能力的平衡'], 'Sonnet、Opus 和 Haiku 是不同档位，不能当作同一天连续升级的三个版本。', 'claude-2-1'),
  model('claude-3-opus', '2024-03-04', 'Claude 3 Opus 发布', 'claude', 'Anthropic', 'claude3', 'Claude 2.1', ['官方报告多项推理与知识评测改善', '支持图像输入'], 'Opus 的使用成本与 Sonnet 不同；发布公告的性能结论来自厂商评测。', 'claude-2-1'),
  model('sonnet-3-5', '2024-06', 'Claude 3.5 Sonnet 发布', 'claude', 'Anthropic', 'sonnet35', 'Claude 3 Sonnet', ['官方报告推理、编程和视觉能力改善', '保持中档模型的成本定位'], '本文按月份记录发布；性能提升不保证每个具体任务都改善。', 'claude-3-sonnet'),
  model('sonnet-3-5-oct', '2024-10-22', 'Claude 3.5 Sonnet 更新', 'claude', 'Anthropic', 'computer-use', 'Claude 3.5 Sonnet · 2024 年 6 月', ['官方报告编码与工具任务提升', '支持实验性的 computer use 能力'], 'Computer use 处于公开测试阶段，仍可能缓慢或出错。', 'sonnet-3-5'),
  model('sonnet-4-5', '2025-09', 'Claude Sonnet 4.5 发布', 'claude', 'Anthropic', 'sonnet45', 'Claude Sonnet 4', ['官方强调 Agent 编程和电脑操作能力', '改进长任务执行表现'], '任务成功率同时受运行框架与工具配置影响。', 'sonnet-4'),
  model('sonnet-4-6', '2026-02', 'Claude Sonnet 4.6 发布', 'claude', 'Anthropic', 'sonnet46', 'Claude Sonnet 4.5', ['官方报告编程、电脑操作和长上下文能力改善', '保持 Sonnet 档位的定价定位'], '不同年代的 OSWorld 评测版本不同，历史分数需核对口径。', 'sonnet-4-5'),
  model('sonnet-5', '2026-06-30', 'Claude Sonnet 5 发布', 'claude', 'Anthropic', 'sonnet5', 'Claude Sonnet 4.6', ['官方报告多步 Agent 任务能力改善', '提供更广的推理预算选择'], '分词器变化可能让相同输入产生更多 token；只比较每 token 单价并不完整。', 'sonnet-4-6'),
  { ...model('deepseek-v2-paper', '2024-05-07', 'DeepSeek-V2 技术报告公开', 'deepseek', 'DeepSeek', 'v2', 'DeepSeek 67B', ['引入 MLA 与稀疏专家计算', '论文报告训练和推理效率改善'], '这里记录技术报告日期；效率数字与具体实验设置绑定。'), kind: '技术报告' },
  { ...model('deepseek-v3-paper', '2024-12', 'DeepSeek-V3 技术报告公开', 'deepseek', 'DeepSeek', 'v3', '此前 DeepSeek-V2 系列', ['扩展混合专家模型训练', '报告更强的语言与推理任务表现'], '公开权重不等于能够在所有设备低成本运行。', 'deepseek-v2-paper'), kind: '技术报告' },
  model('deepseek-r1-0528', '2025-05-28', 'DeepSeek-R1-0528 更新', 'deepseek', 'DeepSeek', 'r1-0528', 'DeepSeek-R1 · 2025 年 1 月', ['官方报告基准与前端能力改善', '支持 JSON 输出和函数调用'], '发布材料没有给出所有任务的独立第三方验证。', 'deepseek-r1'),
  model('grok-4-5', '2026-07-08', 'Grok 4.5 开放 API', 'grok', 'xAI', 'grok-releases', '此前 Grok API 版本', ['面向编程、Agent 与知识工作', '支持可配置的推理强度'], 'API 可用日期与聊天产品上线日期可能不同。'),
  model('grok-4-7', '2026-09-21', 'Grok 4.7 开放 API', 'grok', 'xAI', 'grok-releases', '此前 Grok API 版本', ['支持 500K 上下文和图像输入', '增加更高推理强度选择'], '长上下文请求有独立计价条件；Fast 形态的开放渠道不同。'),
  entry('codex-cli', '2025-04-16', 'Codex CLI 发布', 'OpenAI 的 API 更新日志记录 Codex CLI 发布，将代码生成与本地开发工具结合。', '在终端中探索以自然语言委托编码任务。', ['api-changelog'], ['codex', 'agent'], ['products', 'history'], { milestone: true, company: 'OpenAI', kind: '产品发布', tags: ['编码', '终端'] }),
  entry('codex-mini', '2025-05-15', 'Codex CLI 获得专用模型选择', 'OpenAI 在 API 发布 codex-mini-latest，针对 Codex CLI 使用进行优化。', '产品的执行界面与其可用模型可以分别演进。', ['api-changelog'], ['codex'], ['products'], { company: 'OpenAI', kind: '模型接入', tags: ['编码'], limitation: '此条追踪产品模型接入；不将它当作 Codex 产品首次发布。' }),
  entry('computer-use-beta', '2024-10-22', 'Claude computer use 公开测试', 'Anthropic 开放通过屏幕、鼠标和键盘与电脑交互的实验性能力。', 'Agent 可以操作没有专用 API 的界面。', ['computer-use'], ['agent', 'loop'], ['methods'], { company: 'Anthropic', kind: '公开测试', tags: ['电脑操作'], limitation: '厂商明确称其仍实验性且可能出错。' }),
  entry('artifacts-preview', '2024-06', 'Artifacts 为生成内容提供工作空间', 'Anthropic 在 Claude 3.5 Sonnet 公告中介绍 Artifacts，让生成的内容在独立区域展示。', '人可以围绕具体成果继续修改，而不仅阅读聊天回复。', ['sonnet35'], [], ['products'], { company: 'Anthropic', kind: '功能发布', tags: ['工作空间'] }),
  entry('manus-automations', '2026-09', 'Manus 自动化扩展到事件触发', 'Manus 2.0 公告介绍，连接服务中的事件可以触发后续任务。', '后台工作可以由外部变化发起。', ['manus2'], ['manus', 'loop'], ['products'], { company: 'Manus', kind: '功能发布', announcementGroup: 'manus-2', tags: ['事件触发', '自动化'] }),
  entry('manus-cascade', '2026-09', 'Cascade：按任务引入专业能力', 'Manus 2.0 介绍新一代 Agent 框架，强调按工作需要引入专业能力。', '框架设计会影响 token 使用和任务执行效率。', ['manus2'], ['manus', 'harness', 'context'], ['methods'], { company: 'Manus', kind: '框架更新', announcementGroup: 'manus-2', tags: ['运行框架'], limitation: '公告中的成本和完成时间改善来自特定配置，不是基础模型能力排名。' }),
);
export const events: TimelineEvent[] = [...ideogramDevEvents, ...cohereTranscribeEvents, ...deepseekAppApiEvents, ...baseEvents.map(enrichInstructionEvent).map(enrichHistoricalEvent).map(enrichGemini25Lifecycle), ...instructionEvents, ...historicalEvents, ...recentEvents, ...verified2026Events, ...carbonFusionEvents, ...agenticWorkflowEvents, ...mistralLarge4Events, ...monitoringEvents, ...longcat25Events, ...hydrogenEvents, ...sensenova68Events, ...hyplmEvents, ...antigravityScienceEvents, ...hy4Events, ...kimiK31WeightEvents, ...gpt6CyberEvents, ...ernie55BaseEvents, ...geminiOmni12Events, ...images26Events, ...teammatesEvents, ...inkling2SmallEvents, ...cryptanalysisEvents, ...museSpecializedEvents, ...agentMemoryEvents, ...qwenworkEvents, ...claude52Events, ...museEmberEvents, ...seedream55Events, ...tpu8Events, ...ernieEvolveEvents, ...groot2Events, ...googleNov10Events, ...h3ImageEvents, ...geminiHydrogenEvents, ...claudeMeetingsNov12Events, ...claudeWorkspaceNov10Events];
