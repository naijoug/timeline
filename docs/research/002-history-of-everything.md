# 002 · The History of Everything

[返回排名与横向比较](README.md) · [2d-inc/HistoryOfEverything](https://github.com/2d-inc/HistoryOfEverything) · **6,579 Stars** · 2026-12-12 12:37:39 UTC

## 手机上如何从亿万年的跨度进入一件事？

主菜单提供搜索、三段时代入口和收藏。用户先挑时代，再进入可上下滚动、可缩放的纵向时间轴。

事件进入视野时出现气泡及相邻动画。点任一处都能进入文章页，文章保留对应视觉元素，再展开完整解释。

**资料与局限**　Flutter 时间轴代码处理时间坐标与动画资源。阅读连贯性来自列表与文章使用同一视觉线索。项目说明未展示逐条事实如何定位原始材料。

## 横向对照

| 比较对象 | 观察 |
| --- | --- |
| [本站相关实现](../../src/components/timeline/Explorer.tsx) | 双方都有从入口到时间轴再到独立长文的阅读层次，也都需要解决从长尺度跳到短尺度的问题。 |
| 与本站的差异 | 该应用以插画辨认事件，本站以年份、标题、关键节点及出处辨认。插画适合跨时代记忆，但数百条技术发布若逐条配动画，更新成本会随事件数增长。 |
| [008 ChronoZoom](008-chronozoom.md) | ChronoZoom 用预先编排的停靠点带读者移动，这里主要由读者滚动和点选控制速度。 |

## 本站可验证的改进

选一个专题给列表与详情共用时代标记，在手机返回列表时确认原事件仍可辨认。关闭动画后，日期、标题和选中状态仍应完整。

## 核查依据

[项目说明](https://github.com/2d-inc/HistoryOfEverything/blob/1864cfb7f2e6e045733d034fdc067e6e4f0c7d1c/README.md) · [时间轴与动画实现](https://github.com/2d-inc/HistoryOfEverything/blob/1864cfb7f2e6e045733d034fdc067e6e4f0c7d1c/app/lib/timeline/timeline.dart)
