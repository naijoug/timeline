# 每日扩充与新主题孵化清单

本文维护 `timeline` 的每日巡查轮转节奏、存量主题补盲方向与新主题孵化队列，供每日自动任务与人工编辑共用。

## 每日执行节奏

- **触发频率**：每日一次（中午 12:30 左右），自动切出 `daily/YYYY-MM-DD` 分支并向 `main` 提 PR。
- **增量代码归档**：新增批次优先按月写入 `src/topics/<topic>/batches/YYYY-MM.ts` 并在主题汇总入口导出，避免单事件零散建文件。
- **日志归档**：2026-12 起的新日志写入 `docs/logs/YYYY-MM/ai-radar-YYYY-MM-DD-HHMM.md` 或 `maintenance-YYYY-MM-DD-HHMM.md`，有实际内容变更时在 `docs/changelog.md` 顶部倒序追加简短条目；无实质变更不写空日报、不提空 PR。

### 固定轨 + 按星期轮转

| 星期 | 每日固定轨 | 当日轮转重点 |
|---|---|---|
| 周一 | AI 一手动态雷达 | 编程语言：大版本发布、标准演进、深化核心语言节点 |
| 周二 | AI 一手动态雷达 | 中国历史：经济、制度、科技与思想文化补盲或节点深化 |
| 周三 | AI 一手动态雷达 | 作家作品：旧书目来源替换核验、新作出版节点、扩展新作家 |
| 周四 | AI 一手动态雷达 | 编程语言：工程生态、并发/类型系统里程碑与跨版本对比 |
| 周五 | AI 一手动态雷达 | 中国历史：重要战役/地理关系、有据事件关系与延伸阅读 |
| 周六 | AI 一手动态雷达 | 新主题孵化：选题调研、时代骨架与首批里程碑起草 |
| 周日 | AI 一手动态雷达 | 新主题孵化：数据落盘、路由接入、全套校验与上线准备 |

## 存量主题维护重点

- **AI 发展史（`ai`）**：持续追踪 OpenAI、Anthropic、Google DeepMind、xAI、DeepSeek、Qwen、Moonshot、智谱、Mistral、Meta 及 Hugging Face 官方仓库；严格区分研究预览、API 可用、开放权重与未来计划；模型节点必须保留 `change` 基线与局限说明。
- **编程语言（`programming-languages`）**：补齐 TypeScript、Python、Go、Rust、Java、Swift、Kotlin、C/C++、JavaScript/ECMAScript 的关键版本与规范演进，突出前后版本比较基线。
- **中国历史（`china-history`）**：在既有通史主干上补充制度转型、科技与经济生活、跨朝代有据关系（`EventRelation`）和可靠的延伸阅读；不按年份猜测朝代归属。
- **喜爱作家（`writers`）**：逐条补强 `docs/writers-source-review.md` 中待核验的旧来源，区分连载、初版单行本、修订版、译介与获奖日期。

## 新主题孵化队列（面向软件开发者与跨学科学习）

按“技术底座 → 产品与交互 → 全球历史对照 → 底层科学”的顺序滚动孵化；每个新主题上线后自动转入存量维护池。

### 1. 计算机系统与互联网基础设施（`computing-systems` · 状态：孵化中，Phase 1 骨架与首批 12 节点已落盘并接入校验）
- **学习价值**：与现有的「编程语言」「AI 发展史」构成完整软件工程铁三角，梳理操作系统、网络协议、数据库、Web 平台、移动与云原生基础设施的关键转折。
- **建议分类**：操作系统与硬件抽象、网络与 Web 协议、数据库与分布式系统、开发与云原生平台。
- **当前进度**：已完成 4 阶段骨架与首批 12 个一手来源里程碑（`src/topics/computing-systems/catalog.ts`，详规划见 `docs/computing-systems-incubation.md`），下一阶段补齐至 20–25 节点并接入版头插画与静态路由。

### 2. 人机交互与产品设计演进（`hci-design` · 状态：排队中）
- **学习价值**：从交互范式演进理解软件产品如何重塑用户习惯，帮助开发者建立产品与界面直觉。
- **建议分类**：图形界面与桌面隐喻、Web 与信息架构、触控与移动交互、生成式与 Agent 交互。

### 3. 世界现代史与科技文明交汇（`world-history` · 状态：排队中）
- **学习价值**：为「中国历史」提供同步的全球历史坐标系，聚焦大航海、印刷术、科学革命、工业革命、电气化与信息革命的联动。
- **建议分类**：文明互通与制度变革、科学革命与工业化、现代世界格局、信息时代。

### 4. 基础科学关键突破（`science` · 状态：排队中）
- **学习价值**：梳理物理学、数学与信息论、现代生物学与航天史中的范式转移，强化第一性原理与跨学科视野。
- **建议分类**：物理与宇宙、数学与信息论、生命科学、航天与工程探索。

## 新主题上线接入检查清单

1. 在 `src/topics/<topic>/` 建立符合 `Catalog` 的数据与 `period` 骨架，所有事件均附可核验 HTTPS 一手来源与 `checkedAt`。
2. 在 `src/core/topics.ts`、`src/core/topic-payloads.server.ts` 与 `scripts/validate.ts` 注册新主题。
3. 在 `src/pages/<topic>/` 复用 `ExplorerIsland`、`TimelinePage` 与 `EventRecord` 生成静态路由（不另起独立配色或布局）。
4. 通过 `npm run check && npm test && npm run validate && npm run build && npm run check:links && npm run check:reading && npm run check:subtimelines && npm run check:performance && npm run test:hydration` 及 PR 真浏览器验收后合并发布。
