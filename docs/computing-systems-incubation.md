# 新主题孵化方案：计算机系统与互联网基础设施（`computing-systems`）

- **孵化启动日**：2026-12-13（周日，UTC+8；顺延承接 12-12 周六因本机离线未执行的孵化轮次）
- **当前阶段**：第一阶段完成（骨架设计、首批 12 个一手来源里程碑数据落盘、`scripts/validate.ts` 校验接入）；第二阶段待补齐剩余 8–18 个节点、生成匹配站内插画风格的 `public/editions/computing-systems.webp` 并接入静态路由与首页五主题导航。

## 1. 主题定位与分类骨架

- **主题路径**：`/computing-systems/`
- **四个演进阶段（`periods`）**：
  1. `foundations-os-db`（1969—1984）：操作系统与关系数据奠基
  2. `internet-web-open-source`（1989—2003）：万维网与开源系统兴起
  3. `distributed-cloud-scale`（2004—2014）：分布式计算与公有云基础设施
  4. `cloud-native-modern-web`（2015—2026）：云原生编排与现代 Web 运行时
- **四个分类（`categories`）**：
  - `os-hardware`：操作系统与硬件抽象
  - `network-web`：网络与 Web 协议
  - `data-distributed`：数据库与分布式系统
  - `cloud-platform`：开发与云原生平台

## 2. 第一阶段已落盘节点（12 条，均附一手来源与 `checkedAt: 2026-12-13`）

1. `1970-06` E. F. Codd 发表关系数据模型论文（CACM）
2. `1974-07` Ritchie & Thompson 发表《UNIX 分时系统》论文（CACM）
3. `1981-09-01` IETF 发布 RFC 791：IPv4 规范定型
4. `1989-03` Tim Berners-Lee 在 CERN 提出万维网提案
5. `1991-08-25` Linus Torvalds 在 Usenet 公开宣布开发 Linux 内核
6. `1993-04-30` CERN 将万维网核心软件释放至公有领域
7. `2004` Google 在 OSDI 2004 发表《MapReduce》论文
8. `2005` Linux 内核社区发起分布式版本控制系统 Git
9. `2006-03-14` Amazon 正式上线对象存储服务 Amazon S3
10. `2015-07` Kubernetes 1.0 正式发布
11. `2019-12-05` W3C 发布 WebAssembly 1.0 正式推荐标准
12. `2022-06` IETF 发布 RFC 9114：HTTP/3 正式标准

## 3. 第二阶段上线待办清单（下个周末轮次推进）

- 扩充至 20–25 个核心里程碑：补齐 TCP/IP 旗帜日（1983）、DNS（RFC 1034/1035）、PostgreSQL / SQLite、Amazon EC2（2006）、iPhone/iOS（2007）、Android 1.0（2008）、Docker（2013）、HTTP/2（RFC 7540, 2015）、AWS Lambda / Firecracker 等一手来源节点。
- 补配符合新版视觉索引风格的 `public/editions/computing-systems.webp` 版头插画与图标映射。
- 在 `src/core/topics.ts`、`src/core/topic-payloads.server.ts`、`src/core/year-index.server.ts`、`src/pages/index.astro`、`src/pages/about.astro` 与 `src/pages/computing-systems/` 完成路由注册与静态页面生成，并更新 `check-reading-ui.ts`、`check-performance.mjs`、`check-hydration.mjs` 纳入五主题验收。
