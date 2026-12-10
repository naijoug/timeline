# AI 时间线覆盖报告

来源最近核查日期：2026-12-10；版本发布批次核查日期：2026-09-30。各来源保留各自核查日期。运行 `npm run report:ai` 从实际数据重新生成本报告。

## 收录范围

当前工作区共 330 个事件、114 个对象、448 份来源；版本发布批次新增 133 条，指令专题新增 3 条，视觉学习到协作系统专题新增 3 条，截至 2026-10-28 的近期核查更新共 23 条。2026-10-24 的重要缺口补齐批次另增 19 条。两个专题分别复用并完善 11、7 个既有节点，保留原事件 ID。

| 主线 | 全部已收录 | 关键节点 | 中国团队筛选 |
| --- | ---: | ---: | ---: |
| AI 技术突破 | 78 | 42 | 3 |
| 模型演进 | 194 | 107 | 79 |
| Agent 应用 | 58 | 39 | 10 |

“当前显示”受时间窗口、关键词、地区、主线和关键节点筛选共同影响；页面同时显示全库和每轨总数。聚合不删除事件，打开组内目录可逐条阅读。

## 研究与日期规则

- 优先使用论文、官方单篇公告、官方仓库和有日期的更新日志；不把媒体转述或搜索摘要的推测写成已确认事实。
- 原始论文、研究预览、公告、权重开放、API 开放和正式开放分别标记；不以模型名称中的快照日期代替发布日期。
- Replit 首发只记 2024-09；Qwen2.5-VL 与 Qwen3-Coder 保留月份。Qwen3.5 采用仓库权重开放日 2026-02-16，而非更早的博客元数据。
- Opus 4.5 公告为 2025-11-24；DeepSeek-V3-0324 的更新公告为 2025-03-25；Kimi k1.5 论文首稿为 2025-01-22。
- Manus Browser Operator 的 2025-11-18 公告与 11 月 22 日全量开放分开说明。Seedance 2.0 使用发布说明日期，不推断更早的灰度上线日。
- Cowork 原文已重定向到当前产品页面。2026-01-12 来自官方博客历史目录的搜索索引；仅收录当时公告的工作方向，后续功能不倒填。
- Kimi K3.1 Pro 的产品发布按官方研究索引记为 2026-10-24，Kimi Code 渠道日志另记 10 月 23 日；当时的完整权重预告保留为历史快照。2026-11-04 的独立节点仅记录权重文件与许可公开可见的检索确认，不推断首次公开日，也不代表完整下载或推理验证。
- Gemini 4 Argon 的 9 月 30 日受限发布与 10 月 13 日公开可用扩展分开记录；MiniMax M3.1 Flash 的 10 月 19 日产品/API 发布与 10 月 23 日权重开放分开记录。
- Mistral Large 4 截至 10 月 24 日仍为 API 公开预览，完整权重是后续计划；Muse 模型家族与 Muse 个人 Agent 产品、Seedream 图像模型与 Seedance 音视频模型分别建档。
- Claude Meetings 按 2026-11-12 逐步 beta 单列，不倒填为 11 月 10 日 Whiteboards 公告时已经普遍开放；Google Meet、套餐、工具授权、外宾默认值差异与限时 beta 用量分别记录。
- Gemini 4 Hydrogen 按11月12日发布记录，企业 GA 与消费端推广分开；1,048,576 tokens 为输入输出共享预算，不与 Deep Principle Hydrogen-1.0 合并。
- 模型记录包含比较基线、变化和限制；只对已有且相同家族的前代建立链接。首个已收录版本不自动宣称为公司最早模型。
- “为什么重要”是编辑解读。模型提升引用论文或厂商报告，未进行独立性能实测，也不拼接不同评测设置的排名。
- 同页发布模型与产品时保留两条事件、关联同次公告，共用一个来源；多个模型尺寸通常作为系列事件，不靠拆尺寸凑数量。

## 尚未穷尽的范围

本轮重点补齐语言、推理、编码模型及 Agent 的公开演进，增加视觉、图像和视频生成代表路线。全球覆盖包括中国、美国、欧洲、加拿大、阿联酋、日本和韩国团队；这不等于覆盖每家公司、每个地区或每个快照。

- 文心、混元、盘古、Step、日日新、Falcon 等仍以代表节点为主；Phi 当前仅补充 phi-1，后续 Phi、IBM Granite、更多地区语言模型及垂直模型仍待系统研究。
- 视觉、音频、视频、具身与世界模型当前只收录部分代表事件，尚未形成各系列的完整版本链。
- AutoGen 已按开发框架归入技术与方法；LangGraph、CrewAI 等仍待补充，不直接当作面向用户的应用来增加数量。
- Manus 最初邀请测试的精确一手发布时间、本轮未核实的产品小版本暂不补猜。已有多个后续重要升级可追踪。
- 资料截至本次核查；外链可能跳转或改写。OpenAI 部分公告拒绝普通 HTTP 抓取，采用可读取的官方网页索引交叉核对；结构测试不等于实时外链全部可访问。

## 按对象的覆盖

| 对象 | 团队 | 主轨事件数 | 最早已收录 | 最近已收录 |
| --- | --- | ---: | --- | --- |
| AutoGLM | 智谱 | 2 | 2024-10-28 | 2025-12-09 |
| BERT | Google | 1 | 2018-10-11 | 2018-10-11 |
| Claude | Anthropic | 25 | 2023-03-14 | 2026-11-09 |
| Claude Code | Anthropic | 4 | 2025-02-24 | 2026-02-05 |
| Claude Cowork | Anthropic | 1 | 2026-01-12 | 2026-01-12 |
| Claude Meetings | Anthropic | 1 | 2026-11-12 | 2026-11-12 |
| CLIP | OpenAI | 1 | 2021-01-05 | 2021-01-05 |
| Codex | OpenAI | 6 | 2025-04-16 | 2026-09-29 |
| Cohere Transcribe | Cohere | 1 | 2026-12-07 | 2026-12-07 |
| Command | Cohere | 2 | 2024-03 | 2025-03-13 |
| Cue | Manus | 1 | 2026-09 | 2026-09 |
| Cursor Agent | Cursor | 4 | 2024-11-24 | 2025-10-29 |
| DALL·E | OpenAI | 1 | 2021-01-05 | 2021-01-05 |
| DeepSeek | DeepSeek | 15 | 2024-01-25 | 2026-10-17 |
| Devin | Cognition | 2 | 2024-03 | 2025-04-03 |
| ERNIE / 文心 | 百度 | 3 | 2025-06-30 | 2026-11-05 |
| EXAONE | LG AI Research | 1 | 2024-08-07 | 2024-08-07 |
| Falcon | TII | 1 | 2023-09-06 | 2023-09-06 |
| FLUX | Black Forest Labs | 1 | 2024-08-01 | 2024-08-01 |
| Gemini | Google | 12 | 2023-12-06 | 2026-11-12 |
| Gemini CLI | Google | 1 | 2025-06-25 | 2025-06-25 |
| Gemini Robotics | Google DeepMind | 1 | 2026-11-10 | 2026-11-10 |
| Gemini Robotics ER | Google DeepMind | 1 | 2026-10-27 | 2026-10-27 |
| Gemma | Google | 4 | 2024-02-21 | 2026-04-02 |
| Generative Agents | Stanford / Google Research | 1 | 2023-04-07 | 2023-04-07 |
| Genie | Google DeepMind | 1 | 2026-10-27 | 2026-10-27 |
| GitHub Copilot | GitHub | 3 | 2025-05-19 | 2026-10-28 |
| GLM | 智谱 | 9 | 2025-07-28 | 2026-08-26 |
| GPT | OpenAI | 28 | 2018-06-11 | 2026-11-05 |
| Grok | xAI | 5 | 2024-08-13 | 2026-09-21 |
| Grok Bot | xAI | 1 | 2026-08-11 | 2026-08-11 |
| Hunyuan / 混元 | 腾讯 | 5 | 2025-03-21 | 2026-11-04 |
| Hydrogen | Deep Principle | 1 | 2026-11-02 | 2026-11-02 |
| HyPLM | 腾讯 | 1 | 2026-11-02 | 2026-11-02 |
| Ideogram | Ideogram | 1 | 2026-12-09 | 2026-12-09 |
| Inkling | Thinking Machines Lab | 1 | 2026-11-05 | 2026-11-05 |
| Jules | Google | 2 | 2025-05-20 | 2025-08-06 |
| Kimi | 月之暗面 | 8 | 2025-01-22 | 2026-11-04 |
| Kimi Agent | 月之暗面 | 2 | 2025-09-26 | 2026-01-27 |
| Liquid Foundation Models | Liquid AI | 1 | 2026-10-27 | 2026-10-27 |
| Llama | Meta | 7 | 2023-02-24 | 2025-04-05 |
| LongCat | 美团 | 1 | 2026-11-02 | 2026-11-02 |
| Manus | Manus | 8 | 2025-07-31 | 2026-09 |
| Manus Studio | Manus | 1 | 2026-09 | 2026-09 |
| MiniMax | MiniMax | 7 | 2025-06-16 | 2026-10-23 |
| MiniMax Agent | MiniMax | 2 | 2025-06-19 | 2025-10-27 |
| MiniMax H3-Image | MiniMax | 1 | 2026-11-10 | 2026-11-10 |
| Mistral | Mistral AI | 9 | 2023-09-27 | 2026-10-29 |
| Mistral Vibe | Mistral AI | 1 | 2025-12-09 | 2025-12-09 |
| Muse | Meta | 2 | 2026-09 | 2026-11-06 |
| Muse 模型 | Meta | 3 | 2026-10-12 | 2026-11-09 |
| Nanbeige / 南北阁 | 南北阁 | 1 | 2026-10-24 | 2026-10-24 |
| NVIDIA GR00T | NVIDIA | 1 | 2026-11-09 | 2026-11-09 |
| OpenHands / OpenDevin | OpenHands 社区 | 1 | 2024-07-23 | 2024-07-23 |
| Operator / ChatGPT agent | OpenAI | 3 | 2025-01-23 | 2025-07-17 |
| Pangu / 盘古 | 华为 | 1 | 2025-06-30 | 2025-06-30 |
| Perplexity Teammates | Perplexity | 1 | 2026-11-05 | 2026-11-05 |
| Phi | Microsoft | 1 | 2023-06-20 | 2023-06-20 |
| Qwen / 通义千问 | 阿里巴巴 | 14 | 2024-02-04 | 2026-08-12 |
| Qwen Code | 阿里巴巴 | 1 | 2025-07 | 2025-07 |
| Replit Agent | Replit | 4 | 2024-09 | 2026-03-11 |
| Sakana Evo 系列 | Sakana AI | 1 | 2024-03-21 | 2024-03-21 |
| Seed / 豆包基础模型 | 字节跳动 | 3 | 2025-05-13 | 2026-06-23 |
| Seedance | 字节跳动 | 3 | 2025-12-16 | 2026-07-31 |
| Seedream | 字节跳动 | 2 | 2026-07-08 | 2026-11-09 |
| SenseNova / 日日新 | 商汤 | 2 | 2025-04-10 | 2026-11-02 |
| Stable Diffusion | Stability AI | 1 | 2022-08-22 | 2022-08-22 |
| Step | 阶跃星辰 | 1 | 2025-07-31 | 2025-07-31 |
| SWE-agent | Princeton / Stanford | 1 | 2024-05-06 | 2024-05-06 |
| T5 | Google | 1 | 2019-10-23 | 2019-10-23 |
| TRAE | 字节跳动 | 1 | 2025-07-17 | 2025-07-17 |
| UI-TARS | 字节跳动 | 1 | 2025-01 | 2025-01 |
| Unlimited-OCR | 百度 | 1 | 2026-10-27 | 2026-10-27 |
| Wan / 通义万相 | 阿里巴巴 | 1 | 2025-02-25 | 2025-02-25 |
| Whisper | OpenAI | 1 | 2022-09-21 | 2022-09-21 |
| 千问办公 QwenWork | 钉钉 | 1 | 2026-11-09 | 2026-11-09 |

## 近期更新与原始依据（最近核查 2026-10-28）

近期更新查阅厂商公告、官方模型卡及独立评测机构的原始发布。榜单上线、评测研究预览、模型更新、API 正式开放与标准治理变化分别记录；不把厂商成绩当独立实测，不混淆榜单得分与通过率，也不把后续计划写成已发布。

| 日期 | 事件 | 事件口径 | 原始来源 |
| --- | --- | --- | --- |
| 2026-10-27 | Intelligence Index v5：评测量尺更新 | 评测方法更新 | [Artificial Analysis](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5)、[Artificial Analysis](https://artificialanalysis.ai/methodology/intelligence-benchmarking)、[Artificial Analysis](https://artificialanalysis.ai/methodology/progress-index) |
| 2026-10-27 | Anthropic 公开 ETH 研究材料，供进一步审查 | 研究材料公开 | [Anthropic / anthropics/formal-math](https://github.com/anthropics/formal-math/pull/31)、[Anthropic](https://raw.githubusercontent.com/anthropics/formal-math/16a5ce41304fcdaea4e0be7c132e1c361dc26da5/eth/README.md)、[Anthropic](https://raw.githubusercontent.com/anthropics/formal-math/16a5ce41304fcdaea4e0be7c132e1c361dc26da5/eth/MainResults.lean) |
| 2026-10-27 | Gemini Robotics ER 2 进入云端公开预览 | 云平台公开预览 | [Google DeepMind](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-robotics-er-2/)、[Google Cloud](https://cloud.google.com/blog/products/ai-machine-learning/gemini-robotics-embodied-reasoning-2-is-now-available-on-google-cloud)、[Google Cloud](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/robotics-er-2) |
| 2026-10-27 | Genie 4 研究预览：原生声音与实时世界模拟 | 研究预览 | [Google DeepMind · Raia Hadsell、Diego Rivas、Hang Qi](https://deepmind.google/blog/genie-4-a-new-generation-of-world-simulation/)、[Google DeepMind](https://deepmind.google/models/genie/) |
| 2026-10-27 | LFM3 发布：端侧混合架构与专门任务模型 | 模型发布与权重公开 | [Liquid AI](https://www.liquid.ai/blog/lfm3)、[Liquid AI](https://huggingface.co/LiquidAI/LFM3-1.7B/blob/40ebe0aa6662c9d40389c2f5d565b6a2c6aebacd/README.md)、[Liquid AI · Hugging Face](https://huggingface.co/api/models/LiquidAI/LFM3-1.7B/tree/40ebe0aa6662c9d40389c2f5d565b6a2c6aebacd)、[Liquid AI](https://huggingface.co/LiquidAI/LFM3-1.7B/blob/40ebe0aa6662c9d40389c2f5d565b6a2c6aebacd/LICENSE) |
| 2026-10-27 | Unlimited-OCR 2 开放权重：面向超长文档的跨页解析 | 权重开放 | [百度](https://huggingface.co/baidu/Unlimited-OCR-2/blob/04647c7a6098d8d58915f003536a741c82eafb40/README.md)、[百度](https://huggingface.co/baidu/Unlimited-OCR-2/blob/04647c7a6098d8d58915f003536a741c82eafb40/model.safetensors.index.json)、[百度](https://github.com/baidu/Unlimited-OCR)、[百度](https://github.com/baidu/Unlimited-OCR/blob/main/LICENSE) |
| 2026-10-26 | Axiom 发布 CFSG 形式化证明材料 | 研究材料公开 | [Axiom Math](https://axiommath.ai/research/the-enormous-theorem-formalized/)、[Axiom Math](https://github.com/AxiomMath/CFSG/blob/69cb972f587a3ecc035e092253167ff2e303c962/formalization.yaml)、[Axiom Math](https://github.com/AxiomMath/CFSG/blob/69cb972f587a3ecc035e092253167ff2e303c962/Comparator/Solution.lean)、[Axiom Math](https://github.com/AxiomMath/CFSG/blob/69cb972f587a3ecc035e092253167ff2e303c962/CFSG/Statement.lean#L4923-L4936)、[Axiom Math](https://github.com/AxiomMath/CFSG/blob/69cb972f587a3ecc035e092253167ff2e303c962/CFSG/Milestones/CFSG_classification.lean#L4633-L4648)、[Axiom Math](https://github.com/AxiomMath/CFSG/blob/69cb972f587a3ecc035e092253167ff2e303c962/lake-manifest.json) |
| 2026-10-26 | Hy-SimulMT 开放权重：中英实时同传与配套工具 | 权重开放 | [腾讯混元](https://huggingface.co/tencent/Hy-SimulMT-30B-A3B-Interleave/blob/2f3d831b8fe28e2597091598ed60a376a3db5bc0/README.md)、[腾讯混元](https://huggingface.co/tencent/Hy-SimulMT-30B-A3B-Interleave/tree/2f3d831b8fe28e2597091598ed60a376a3db5bc0)、[腾讯混元](https://huggingface.co/tencent/Hy-SimulMT-30B-A3B-Interleave/commit/da7f540744bee4c3003935dbb770cae9cf12ab81)、[腾讯混元](https://github.com/Tencent-Hunyuan/Hy-SimulMT)、[腾讯混元](https://huggingface.co/tencent/Hy-SimulMT-30B-A3B-Interleave/blob/2f3d831b8fe28e2597091598ed60a376a3db5bc0/LICENSE.txt) |
| 2026-10-26 | GPT-6.1 Terra 发布：视觉推理、计算机使用与低成本档位 | API 开放 | [OpenAI](https://openai.com/index/introducing-gpt-6-1-terra/)、[OpenAI](https://developers.openai.com/api/docs/models/gpt-6.1-terra)、[OpenAI](https://deploymentsafety.openai.com/gpt-6-1-terra) |
| 2026-10-26 | OpenAI 公开科学研究材料，交由学界检验 | 研究材料公开 | [OpenAI](https://openai.com/index/building-scientific-understanding-with-academic-communities/)、[OpenAI](https://raw.githubusercontent.com/openai/math/7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a/README.md)、[OpenAI](https://raw.githubusercontent.com/openai/math/7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a/lean/docs/079.md)、[OpenAI](https://raw.githubusercontent.com/openai/math/7ef5c0cc5ca4b0e072b7a050fca09ab24bc6fa3a/lean/docs/378.md) |
| 2026-10-25 | ByteDance Seed 提出 Recycler：跨 token 回收隐藏状态 | 架构研究公开 | [ByteDance Seed](https://seed.bytedance.com/en/public_papers/recycler-cost-free-latent-reasoning-via-hidden-state-recycling)、[ByteDance Seed](https://lf3-static.bytednsdoc.com/obj/eden-cn/hyvsmeh7uhobf/recycler_arxiv%20(2).pdf) |
| 2026-10-24 | Kimi K3.1 Pro 发布：强化长程编程与 Agent | 模型发布 | [月之暗面](https://www.kimi.com/en/blog/kimi-k3-1-pro)、[月之暗面](https://www.kimi.com/en/blog/)、[月之暗面](https://www.kimi.com/code/docs/en/kimi-code/whats-new.html)、[Artificial Analysis](https://artificialanalysis.ai/articles/kimi-k3-1-pro-launch-benchmarks)、[Artificial Analysis](https://artificialanalysis.ai/methodology/intelligence-benchmarking) |
| 2026-10-24 | Nanbeige4.3-33B：面向 Agent 的开放权重教师模型 | 权重开放 | [Nanbeige LLM Lab](https://huggingface.co/Nanbeige/Nanbeige4.3-33B)、[Nanbeige LLM Lab](https://huggingface.co/Nanbeige/Nanbeige4.3-33B/commit/0dacc64718ab6a5a7cbfc74cacc663d6c5c3de05)、[Nanbeige LLM Lab](https://huggingface.co/Nanbeige/Nanbeige4.3-33B/commits/main)、[Nanbeige LLM Lab](https://huggingface.co/Nanbeige/Nanbeige4.3-33B/tree/main)、[Nanbeige LLM Lab](https://huggingface.co/Nanbeige)、[Nanbeige LLM Lab](https://huggingface.co/Nanbeige/Nanbeige4.3-33B/discussions/6) |
| 2026-10-24 | 英国宣布设立 AI Biosecurity Lab | 机构与治理公告 | [英国 Cabinet Office](https://www.gov.uk/government/news/introducing-the-ai-biosecurity-lab)、[英国 HM Treasury](https://www.gov.uk/government/news/chancellor-unveils-britains-ambitious-plan-for-ai) |
| 2026-10-23 | AISI 与 Anthropic 分别发布 Agent 越界事件对齐分析 | 安全评估报告 | [Anthropic](https://www.anthropic.com/research/alignment-assessment-ukaisi)、[英国 AI Security Institute](https://www.aisi.gov.uk/blog/investigating-alignment-failures-in-aisis-incident)、[英国 AI Security Institute](https://www.aisi.gov.uk/category/organisation) |
| 2026-10-23 | OpenAI 公布前沿训练环境隔离与红队报告 | 安全工程报告 | [OpenAI](https://openai.com/index/securing-our-frontier-model-training-environment/) |
| 2026-10-22 | Anthropic 与 Theorem 展示大规模软件形式化验证 | 研究与证明公开 | [Anthropic](https://www.anthropic.com/research/formal-verification)、[Theorem](https://github.com/theorem-labs/oss-verify-proofs)、[Theorem](https://github.com/theorem-labs/rocq-linux-process-semantics) |
| 2026-10-22 | SageMaker AI Training Sessions 正式可用 | 平台正式可用 | [AWS](https://aws.amazon.com/blogs/machine-learning/announcing-new-ways-to-customize-models-with-sagemaker-ai-without-managing-gpus/)、[AWS](https://docs.aws.amazon.com/sagemaker/latest/dg/customizing-models-training-sessions.html) |
| 2026-10-22 | Decisions API 正式开放：把小决策接入应用 | 正式开放 | [OpenAI](https://openai.com/index/decisions-api/) |
| 2026-10-22 | Agent Skills 捐赠给 Agentic AI Foundation | 标准治理更新 | [Anthropic](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation) |
| 2026-10-17 | DeepSeek-V4.1-Flash-1017 更新 | 模型更新 | [DeepSeek](https://api-docs.deepseek.com/updates/)、[DeepSeek](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017) |
| 2026-10-14 | AA-Robotics v0.1：让语言模型操作真实机械臂 | 评测研究预览 | [Artificial Analysis](https://artificialanalysis.ai/articles/aa-robotics) |
| 2026-10-12 | Artificial Analysis 上线 FrontierCode 1.1 榜单 | 独立评测榜单上线 | [Artificial Analysis](https://artificialanalysis.ai/articles/frontiercode) |

## 2026 年重要缺口补齐（核查 2026-10-24）

本批次限定为有一手材料、明确日期与重要能力或可获得性变化的节点，不把零散产品新闻全部加入时间线。多尺寸同次发布合并成一个节点，受限开放、API 预览与权重可下载按实际阶段区分。本批次不扩展为零散新闻或套餐更新列表，也不代表 2026 年已全部覆盖。

| 日期 | 事件 | 事件口径 | 原始来源 |
| --- | --- | --- | --- |
| 2026-10-23 | MiniMax M3.1 Flash 权重开放 | 权重开放 | [MiniMax](https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash/commits/main)、[MiniMax](https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash)、[MiniMax](https://www.minimax.io/blog/minimax-m31f) |
| 2026-10-23 | Hy-Nomas：可交互的视频世界模型 | 模型与权重开放 | [腾讯](https://huggingface.co/tencent/Hy-Nomas)、[腾讯](https://huggingface.co/tencent/Hy-Nomas/commits/main)、[腾讯](https://github.com/Tencent-Hunyuan/Hy-Nomas) |
| 2026-10-19 | MiniMax M3.1 Flash：低成本多模态 Agent 模型 | 模型发布 | [MiniMax](https://www.minimax.io/blog/minimax-m31f)、[MiniMax](https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash)、[MiniMax](https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash/commits/main) |
| 2026-10-15 | Muse Spark Open 正式开放权重 | 权重开放 | [Meta](https://research.meta.ai/blog/muse-spark-open)、[Meta · Hugging Face](https://huggingface.co/meta-models/Muse-Spark-Open-816B-A42B)、[Meta · Hugging Face](https://huggingface.co/meta-models/Muse-Spark-Open-816B-A42B/tree/main) |
| 2026-10-13 | Gemini 4 Argon 扩展公开可用 | 公开可用范围扩展 | [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/)、[Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/) |
| 2026-10-12 | Muse Wonder 与 Wonder Full 发布 | 模型发布 | [Meta](https://research.meta.ai/blog/muse-wonder) |
| 2026-10-07 | Claude Haiku 5.5：更低成本的 Agent 子任务 | 模型发布 | [Anthropic](https://www.anthropic.com/claude-haiku-5-5) |
| 2026-10-06 | Mistral Large 4 进入公开预览 | 公开预览 | [Mistral AI](https://mistral.ai/news/mistral-large-4/) |
| 2026-09-30 | Gemini 4 Argon 首次公布 | 公布与受限开放 | [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/)、[Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/) |
| 2026-09-29 | Codex Cloud：在可复用云环境中持续开发 | 产品更新 | [OpenAI](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) |
| 2026-09-22 | Claude Opus 5.5：旗舰能力与效率升级 | 模型发布 | [Anthropic](https://www.anthropic.com/claude-opus-5-5) |
| 2026-09-01 | Claude Fable 5.1 与 Mythos 5.1 发布 | 模型发布 | [Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-1)、[Anthropic](https://www.anthropic.com/claude/fable) |
| 2026-08-28 | 腾讯 Hy4 预览版开放权重 | 预览与权重开放 | [腾讯](https://www.tencent.com/tencent-releases-and-open-sources-tencent-hy4-preview/) |
| 2026-07-31 | Seedance 2.5：长镜头与多模态参考 | 模型发布 | [字节跳动](https://seed.bytedance.com/en/blog/one-take-creation-flexible-referencing-introducing-seedance-2-5?view_from=content_recommend) |
| 2026-07-08 | Seedream 5.0 Pro：从图像生成走向设计编辑 | 模型发布 | [字节跳动](https://seed.bytedance.com/en/blog/beyond-generation-it-understands-design-introducing-seedream-5-0-pro?view_from=content_recommend) |
| 2026-06-09 | Claude Fable 5 与 Mythos 5 公布 | 模型发布 | [Anthropic](https://www.anthropic.com/news/claude-fable-5-mythos-5) |
| 2026-06-01 | MiniMax M3：原生多模态与长程任务 | 模型发布 | [MiniMax](https://www.minimax.io/blog/minimax-m3) |
| 2026-05-09 | 文心 ERNIE 5.1 发布 | 模型发布 | [百度](https://ernie.baidu.com/blog/posts/ernie-5.1-0508-release/) |
| 2026-04-02 | Gemma 4：面向推理与 Agent 的开放模型 | 模型发布 | [Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/) |

## 2026-09-30 版本发布批次与原始依据

| 日期 | 事件 | 事件口径 | 原始来源 |
| --- | --- | --- | --- |
| 2018-06-11 | GPT：生成式语言预训练 | 模型发布 | [OpenAI](https://openai.com/index/language-unsupervised/) |
| 2019-02-14 | GPT-2：零样本任务迁移 | 模型发布 | [OpenAI](https://openai.com/index/better-language-models/) |
| 2019-10-23 | T5：统一的文本到文本模型 | 论文首发 | [Google](https://arxiv.org/abs/1910.10683v1) |
| 2019-11-05 | GPT-2 完整权重开放 | 权重开放 | [OpenAI](https://openai.com/index/gpt-2-1-5b-release/) |
| 2021-01-05 | CLIP：连接文本与图像 | 研究发布 | [OpenAI](https://openai.com/index/clip/) |
| 2021-01-05 | DALL·E：文字生成图像 | 研究发布 | [OpenAI](https://openai.com/index/dall-e/) |
| 2021-07-07 | Codex 代码模型论文 | 论文首发 | [OpenAI](https://arxiv.org/abs/2107.03374) |
| 2022-08-22 | Stable Diffusion 公开发布 | 权重开放 | [Stability AI](https://stability.ai/news-updates/stable-diffusion-public-release) |
| 2023-02-24 | LLaMA 首次公布 | 模型发布 | [Meta](https://ai.meta.com/blog/large-language-model-llama-meta-ai/) |
| 2023-03-14 | Claude / Claude Instant | 模型发布 | [Anthropic](https://www.anthropic.com/news/introducing-claude) |
| 2023-04-07 | Generative Agents：记忆、反思与规划 | 论文首发 | [Stanford / Google Research](https://arxiv.org/abs/2304.03442) |
| 2023-09-27 | Mistral 7B | 模型发布 | [Mistral AI](https://mistral.ai/news/announcing-mistral-7b/) |
| 2023-11-06 | GPT-4 Turbo 预览 | API 预览 | [OpenAI](https://developers.openai.com/api/docs/changelog)、[OpenAI](https://openai.com/index/new-models-and-developer-products-announced-at-devday/) |
| 2023-12-06 | Gemini 1.0 | 模型发布 | [Google](https://blog.google/technology/ai/google-gemini-ai/) |
| 2024-01-25 | DeepSeek-Coder 技术论文 | 论文首发 | [DeepSeek](https://arxiv.org/abs/2401.14196) |
| 2024-02-04 | Qwen1.5 | 模型发布 | [阿里巴巴](https://qwenlm.github.io/blog/qwen1.5/) |
| 2024-02-21 | Gemma 开放模型 | 模型发布 | [Google](https://blog.google/technology/developers/gemma-open-models/) |
| 2024-02-26 | Mistral Large | 模型发布 | [Mistral AI](https://mistral.ai/news/mistral-large/) |
| 2024-03-13 | Claude 3 Haiku | 模型发布 | [Anthropic](https://www.anthropic.com/news/claude-3-haiku) |
| 2024-03-21 | EvoLLM-JP / EvoVLM-JP | 研究发布 | [Sakana AI](https://sakana.ai/evolutionary-model-merge/) |
| 2024-05-06 | SWE-agent：为 Agent 设计电脑接口 | 论文首发 | [Princeton / Stanford](https://arxiv.org/abs/2405.15793) |
| 2024-06-07 | Qwen2 | 模型发布 | [阿里巴巴](https://qwenlm.github.io/blog/qwen2/) |
| 2024-06-17 | DeepSeek-Coder-V2 技术论文 | 论文首发 | [DeepSeek](https://arxiv.org/abs/2406.11931) |
| 2024-06-27 | Gemma 2 | 模型发布 | [Google](https://blog.google/technology/developers/google-gemma-2/) |
| 2024-07-18 | GPT-4o mini | 模型发布 | [OpenAI](https://openai.com/index/gpt-4o-mini-advancing-cost-efficient-intelligence/) |
| 2024-07-23 | OpenDevin / OpenHands 平台论文 | 论文首发 | [OpenHands 社区](https://arxiv.org/abs/2407.16741) |
| 2024-07-24 | Mistral Large 2 | 模型发布 | [Mistral AI](https://mistral.ai/news/mistral-large-2407/) |
| 2024-08-01 | FLUX.1 | 模型发布 | [Black Forest Labs](https://bfl.ai/blog/24-08-01-bfl) |
| 2024-08-07 | EXAONE 3.0 研究权重开放 | 权重开放 | [LG AI Research](https://github.com/LG-AI-EXAONE/EXAONE-3.0) |
| 2024-08-13 | Grok-2 / mini 测试版 | 测试版 | [xAI](https://x.ai/news/grok-2) |
| 2024-08-29 | Qwen2-VL | 模型发布 | [阿里巴巴](https://qwenlm.github.io/blog/qwen2-vl/) |
| 2024-09 | Replit Agent 首次推出 | 产品发布 | [Replit](https://replit.com/blog/introducing-replit-agent) |
| 2024-09-05 | DeepSeek-V2.5 | 模型发布 | [DeepSeek](https://api-docs.deepseek.com/news/news0905/) |
| 2024-09-12 | o1-preview / o1-mini | 研究预览 | [OpenAI](https://openai.com/index/introducing-openai-o1-preview/) |
| 2024-09-25 | Llama 3.2：视觉与端侧 | 模型发布 | [Meta](https://ai.meta.com/blog/llama-3-2-connect-2024-vision-edge-mobile-devices/) |
| 2024-10-28 | AutoGLM：浏览器与手机 GUI Agent | 论文首发 | [智谱](https://arxiv.org/abs/2411.00820) |
| 2024-11-12 | Qwen2.5-Coder 完整系列 | 模型发布 | [阿里巴巴](https://qwenlm.github.io/blog/qwen2.5-coder-family/) |
| 2024-12 | Llama 3.3 70B | 模型发布 | [Meta](https://ai.meta.com/blog/future-of-ai-built-with-llama/) |
| 2024-12-17 | o1 开放 API | API 开放 | [OpenAI](https://developers.openai.com/api/docs/changelog)、[OpenAI](https://openai.com/index/o1-and-new-tools-for-developers/) |
| 2025-01 | Qwen2.5-VL | 模型发布 | [阿里巴巴](https://qwenlm.github.io/blog/qwen2.5-vl/) |
| 2025-01-22 | Kimi k1.5 技术论文 | 论文首发 | [月之暗面](https://arxiv.org/abs/2501.12599) |
| 2025-01-23 | Operator 研究预览 | 研究预览 | [OpenAI](https://openai.com/index/introducing-operator/) |
| 2025-01-31 | o3-mini | 模型发布 | [OpenAI](https://openai.com/index/openai-o3-mini/) |
| 2025-02-02 | ChatGPT deep research | 产品发布 | [OpenAI](https://openai.com/index/introducing-deep-research/) |
| 2025-02-19 | Grok 3 推理路线公告 | 技术公告 | [xAI](https://x.ai/blog/grok-3) |
| 2025-02-25 | Wan2.1 开放视频模型 | 权重开放 | [阿里巴巴](https://github.com/Wan-Video/Wan2.1) |
| 2025-02-27 | GPT-4.5 研究预览 | 研究预览 | [OpenAI](https://openai.com/index/introducing-gpt-4-5/) |
| 2025-03-06 | QwQ-32B | 模型发布 | [阿里巴巴](https://qwenlm.github.io/blog/qwq-32b/) |
| 2025-03-12 | Gemma 3 | 模型发布 | [Google](https://blog.google/technology/developers/gemma-3/)、[Google DeepMind](https://ai.google.dev/gemma/docs/core/model_card_3) |
| 2025-03-13 | Command A | 模型发布 | [Cohere](https://docs.cohere.com/changelog/command-a) |
| 2025-03-25 | DeepSeek-V3-0324 更新公告 | 模型发布 | [DeepSeek](https://api-docs.deepseek.com/news/news250325/) |
| 2025-03-25 | Gemini 2.5 Pro 实验版 | 实验版 | [Google](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-model-thinking-updates-march-2025/) |
| 2025-04-03 | Devin 2.0 | 产品更新 | [Cognition](https://cognition.ai/blog/devin-2) |
| 2025-04-05 | Llama 4 Scout / Maverick | 模型发布 | [Meta](https://ai.meta.com/blog/llama-4-multimodal-intelligence/) |
| 2025-04-14 | GPT-4.1 系列 | API 开放 | [OpenAI](https://openai.com/index/gpt-4-1/)、[OpenAI](https://developers.openai.com/api/docs/changelog) |
| 2025-04-16 | o3 / o4-mini | 模型发布 | [OpenAI](https://openai.com/index/introducing-o3-and-o4-mini/) |
| 2025-05-13 | Seed1.5-VL 技术公告 | 技术公告 | [字节跳动](https://seed.bytedance.com/en/blog/first-release-of-seed-vlm-tech-report-comprehensive-solutions-for-image-video-gui-and-game)、[Dong Guo 等 · arXiv](https://arxiv.org/abs/2505.07062) |
| 2025-05-15 | Cursor Background Agents 预览 | 早期预览 | [Cursor](https://cursor.com/changelog/0-50) |
| 2025-05-16 | Codex 云端研究预览 | 研究预览 | [OpenAI](https://openai.com/index/introducing-codex/) |
| 2025-05-21 | Devstral：软件工程模型 | 模型发布 | [Mistral AI](https://mistral.ai/news/devstral/) |
| 2025-06-04 | Cursor 1.0：后台 Agent 与 Bugbot | 产品更新 | [Cursor](https://cursor.com/changelog/1-0) |
| 2025-06-10 | Magistral：多语言推理 | 模型发布 | [Mistral AI](https://mistral.ai/news/magistral/) |
| 2025-06-25 | Gemini CLI 开源 | 开源发布 | [Google](https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-cli-open-source-ai-agent/) |
| 2025-07 | Qwen3-Coder | 模型发布 | [阿里巴巴](https://qwenlm.github.io/blog/qwen3-coder/) |
| 2025-07 | Qwen Code 发布 | 开源发布 | [阿里巴巴](https://qwenlm.github.io/blog/qwen3-coder/) |
| 2025-07-09 | Grok 4 / Heavy | 模型发布 | [xAI](https://x.ai/news/grok-4) |
| 2025-07-17 | ChatGPT agent | 产品发布 | [OpenAI](https://openai.com/index/introducing-chatgpt-agent/) |
| 2025-07-17 | TRAE SOLO 模式 | 产品发布 | [字节跳动](https://www.trae.ai/blog/product_solo) |
| 2025-07-31 | Manus Wide Research | 产品更新 | [Manus](https://manus.im/blog/introducing-wide-research) |
| 2025-08-05 | Claude Opus 4.1 | 模型发布 | [Anthropic](https://www.anthropic.com/news/claude-opus-4-1) |
| 2025-08-07 | GPT-5 系列 API | API 开放 | [OpenAI](https://developers.openai.com/api/docs/models/gpt-5)、[OpenAI](https://developers.openai.com/api/docs/changelog) |
| 2025-08-11 | GLM-4.5V | 模型发布 | [智谱](https://github.com/zai-org/GLM-V) |
| 2025-08-21 | DeepSeek-V3.1 | 模型发布 | [DeepSeek](https://api-docs.deepseek.com/news/news250821/) |
| 2025-09-10 | Replit Agent 3 | 产品更新 | [Replit](https://replit.com/blog/introducing-agent-3-our-most-autonomous-agent-yet) |
| 2025-09-11 | Qwen3-Next | 模型发布 | [阿里巴巴](https://github.com/QwenLM/Qwen3.8) |
| 2025-09-29 | DeepSeek-V3.2-Exp | 实验版 | [DeepSeek](https://api-docs.deepseek.com/news/news250929/) |
| 2025-09-30 | GLM-4.6 | 模型发布 | [智谱](https://docs.z.ai/release-notes/new-released) |
| 2025-10-06 | Codex 正式开放 | 正式开放 | [OpenAI](https://openai.com/index/codex-now-generally-available/) |
| 2025-10-15 | Claude Haiku 4.5 | 模型发布 | [Anthropic](https://www.anthropic.com/news/claude-haiku-4-5) |
| 2025-10-16 | Manus 1.5 | 产品更新 | [Manus](https://manus.im/blog/manus-1.5-release) |
| 2025-10-20 | Claude Code 网页研究预览 | 研究预览 | [Anthropic](https://claude.com/blog/claude-code-on-the-web) |
| 2025-10-27 | MiniMax Agent 随 M2 升级 | 产品更新 | [MiniMax](https://www.minimax.io/news/minimax-m2) |
| 2025-10-27 | MiniMax-M2 | 模型发布 | [MiniMax](https://www.minimax.io/news/minimax-m2) |
| 2025-10-29 | Cursor 2.0：并行 Agent | 产品更新 | [Cursor](https://cursor.com/changelog/2-0) |
| 2025-11-06 | Kimi K2 Thinking | 模型发布 | [月之暗面](https://www.kimi.com/blog/kimi-k2-thinking) |
| 2025-11-13 | GPT-5.1 API | API 开放 | [OpenAI](https://developers.openai.com/api/docs/models/gpt-5.1)、[OpenAI](https://developers.openai.com/api/docs/changelog) |
| 2025-11-18 | Gemini 3 预览 | 预览发布 | [Google](https://blog.google/products-and-platforms/products/gemini/gemini-3-gemini-app/) |
| 2025-11-18 | Manus Browser Operator 公布 | 产品公告 | [Manus](https://manus.im/blog/manus-browser-operator) |
| 2025-11-24 | Claude Opus 4.5 | 模型发布 | [Anthropic](https://www.anthropic.com/news/claude-opus-4-5) |
| 2025-12-01 | DeepSeek-V3.2 | 模型发布 | [DeepSeek](https://api-docs.deepseek.com/news/news251201/) |
| 2025-12-01 | Manus Projects | 产品更新 | [Manus](https://manus.im/blog/manus-projects) |
| 2025-12-09 | AutoGLM-Phone 多语言版权重上传 | 权重上传记录 | [智谱](https://huggingface.co/zai-org/AutoGLM-Phone-9B-Multilingual/commit/118ebd2c2262b40fb64d8adfbb632ccf627af532)、[Z.ai](https://github.com/zai-org/Open-AutoGLM) |
| 2025-12-09 | Devstral 2 | 模型发布 | [Mistral AI](https://mistral.ai/news/devstral-2-vibe-cli/) |
| 2025-12-09 | Mistral Vibe CLI | 开源发布 | [Mistral AI](https://mistral.ai/news/devstral-2-vibe-cli/) |
| 2025-12-11 | GPT-5.2 API | API 开放 | [OpenAI](https://developers.openai.com/api/docs/models/gpt-5.2)、[OpenAI](https://developers.openai.com/api/docs/changelog) |
| 2025-12-16 | Seedance 1.5 pro | 模型发布 | [字节跳动](https://seed.bytedance.com/en/blog/sound-and-vision-all-in-one-take-the-official-release-of-seedance-1-5-pro)、[Team Seedance 等 · arXiv](https://arxiv.org/abs/2512.13507) |
| 2025-12-22 | GLM-4.7 | 模型发布 | [智谱](https://docs.z.ai/release-notes/new-released) |
| 2025-12-23 | MiniMax-M2.1 | 模型发布 | [MiniMax](https://www.minimax.io/news/minimax-m21) |
| 2026-01-12 | Cowork：从编码走向日常工作 | 产品公告 | [Anthropic](https://support.claude.com/en/articles/12138966-release-notes) |
| 2026-01-27 | Kimi Agent Swarm 预览 | 预览发布 | [月之暗面](https://www.kimi.com/blog/kimi-k2-5) |
| 2026-01-27 | Kimi K2.5 | 模型发布 | [月之暗面](https://www.kimi.com/blog/kimi-k2-5) |
| 2026-02-02 | Codex macOS 应用 | 产品发布 | [OpenAI](https://openai.com/index/introducing-the-codex-app/) |
| 2026-02-05 | Claude Code Agent Teams 预览 | 研究预览 | [Anthropic](https://www.anthropic.com/news/claude-opus-4-6) |
| 2026-02-05 | Claude Opus 4.6 | 模型发布 | [Anthropic](https://www.anthropic.com/news/claude-opus-4-6) |
| 2026-02-12 | GLM-5 | 模型发布 | [智谱](https://docs.z.ai/release-notes/new-released) |
| 2026-02-12 | MiniMax-M2.5 | 模型发布 | [MiniMax](https://www.minimax.io/news/minimax-m25) |
| 2026-02-12 | Seedance 2.0 发布说明 | 技术公告 | [字节跳动](https://seed.bytedance.com/en/blog/seedance-2-0-official-launch) |
| 2026-02-14 | Seed2.0 | 模型发布 | [字节跳动](https://seed.bytedance.com/blog/seed-2-0-official-launch) |
| 2026-02-16 | Qwen3.5 首批权重 | 权重开放 | [阿里巴巴](https://github.com/QwenLM/Qwen3.8) |
| 2026-02-19 | Gemini 3.1 Pro 预览 | 预览发布 | [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-1-pro/) |
| 2026-02-24 | GPT-5.3-Codex API | API 开放 | [OpenAI](https://developers.openai.com/api/docs/models/gpt-5.3-codex)、[OpenAI](https://developers.openai.com/api/docs/changelog) |
| 2026-03-02 | Qwen3.5 轻量系列 | 模型发布 | [阿里巴巴](https://github.com/QwenLM/Qwen3.8) |
| 2026-03-05 | GPT-5.4 API | API 开放 | [OpenAI](https://developers.openai.com/api/docs/models/gpt-5.4)、[OpenAI](https://developers.openai.com/api/docs/changelog) |
| 2026-03-11 | Replit Agent 4 | 产品更新 | [Replit](https://replit.com/blog/introducing-agent-4-built-for-creativity) |
| 2026-04-07 | GLM-5.1 | 模型发布 | [智谱](https://docs.z.ai/release-notes/new-released) |
| 2026-04-16 | Claude Opus 4.7 | 模型发布 | [Anthropic](https://www.anthropic.com/news/claude-opus-4-7) |
| 2026-04-16 | Qwen3.6-35B-A3B | 模型发布 | [阿里巴巴](https://github.com/QwenLM/Qwen3.8) |
| 2026-04-20 | Kimi K2.6 | 模型发布 | [月之暗面](https://www.kimi.com/blog/kimi-k2-6) |
| 2026-04-24 | DeepSeek-V4 Pro / Flash 预览 | 预览发布 | [DeepSeek](https://api-docs.deepseek.com/news/news260424/) |
| 2026-04-24 | GPT-5.5 API | API 开放 | [OpenAI](https://developers.openai.com/api/docs/models/gpt-5.5)、[OpenAI](https://developers.openai.com/api/docs/changelog) |
| 2026-06-16 | GLM-5.2 | 模型发布 | [智谱](https://docs.z.ai/release-notes/new-released) |
| 2026-06-23 | Seed2.1 | 模型发布 | [字节跳动](https://seed.bytedance.com/en/blog/seed2-1-officially-released-advancing-ai-productivity) |
| 2026-07-09 | GPT-5.6：Sol / Terra / Luna | API 开放 | [OpenAI](https://developers.openai.com/api/docs/changelog) |
| 2026-07-16 | Kimi K3 公布 | 模型公告 | [月之暗面](https://www.kimi.com/blog/kimi-k3) |
| 2026-08-12 | Qwen3.8 首批权重 | 权重开放 | [阿里巴巴](https://github.com/QwenLM/Qwen3.8) |
| 2026-08-13 | DeepSeek-V4-Pro 正式版 | 正式开放 | [DeepSeek](https://api-docs.deepseek.com/news/news260813/) |
| 2026-08-18 | GLM-5.3 | 模型发布 | [智谱](https://docs.z.ai/release-notes/new-released) |
| 2026-08-26 | GLM-5.3-Flash | 模型发布 | [智谱](https://docs.z.ai/release-notes/new-released) |
| 2026-09-03 | GPT-6 Astra API | API 开放 | [OpenAI](https://developers.openai.com/api/docs/changelog) |
| 2026-09-10 | DeepSeek-V4.1-Flash | 模型发布 | [DeepSeek](https://api-docs.deepseek.com/news/news260910/) |
| 2026-09-22 | GPT-6 Sol / Luna API | API 开放 | [OpenAI](https://developers.openai.com/api/docs/changelog) |
| 2026-09-28 | Claude Sonnet 5.5 | 模型发布 | [Anthropic](https://www.anthropic.com/claude-sonnet-5-5) |
| 2026-09-29 | GPT-6.1 Sol API | API 开放 | [OpenAI](https://developers.openai.com/api/docs/changelog) |
