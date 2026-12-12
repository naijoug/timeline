# 008 · ChronoZoom

[返回排名与横向比较](README.md) · [alterm4nn/ChronoZoom](https://github.com/alterm4nn/ChronoZoom) · **181 Stars** · 2026-12-12 12:37:44 UTC

## 怎样让读者跨越很长的历史间隔，仍知道为什么跳到下一站？

从宇宙形成、生命演化到人类历史，用户在同一历史空间改变观察尺度，也可以按导览路线阅读。

导览脚本将视野位置、标题、说明及音轨时间组织为书签，按顺序定位到下一站。作者用停靠点控制讲述节奏。

**资料与局限**　书签组织的是讲述次序，必要时可以跳过中间大片时间。导览脚本本身不能证明停靠点之间存在因果关系。

## 横向对照

| 比较对象 | 观察 |
| --- | --- |
| [本站相关实现](../../src/topics/ai/timelines.ts) | 本站已有编辑挑选的专题路径，单个事件可以在不同路径下使用不同导读语。 |
| 与本站的差异 | ChronoZoom 把作者选定的视野也保存为导览的一部分。本站通过事件 ID 复用正文，默认按日期组织列表，适合直接打开并核对一个节点。 |
| [002 The History of Everything](002-history-of-everything.md) | The History of Everything 通过事件动画帮助记住当前位置。ChronoZoom 借助书签和解说安排下一步阅读。 |

## 本站可验证的改进

在“Transformer 到指令遵循”试做三站导读，复用线路上下文解释选入理由。读者应可跳过任一站、返回总表，并独立打开每篇原文。

## 核查依据

[项目说明](https://github.com/alterm4nn/ChronoZoom/blob/d698ceae3b405d242fd9689f700d741ecda96836/README.md) · [导览书签结构](https://github.com/alterm4nn/ChronoZoom/blob/d698ceae3b405d242fd9689f700d741ecda96836/Source/Chronozoom.UI/scripts/tours.js#L54-L112)
