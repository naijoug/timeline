# 013 · Composer timelines

[返回排名与横向比较](README.md) · [Zulko/composer-timelines](https://github.com/Zulko/composer-timelines) · **10 Stars** · 2026-12-12 12:37:51 UTC

## 读一部作品时，能否顺手知道另一位创作者在做什么？

先选若干位作曲家，所选名字可以写入分享链接。读者从关心的作品年份进入，横向看其他人的活动，再沿单个作曲家追读前后经历。

传记事件和创作目录分开组织，开发记录还介绍了如何收集同年世界事件及乐谱链接。这使同一年可以有多种阅读角度。

**资料与局限**　作者把百科和 IMSLP 等材料预处理为数据，支持按人提交修改。开发记录专门展示模型生成错误年份、地点和遗漏作品的案例，说明候选数据仍要回到原文核实。

## 横向对照

| 比较对象 | 观察 |
| --- | --- |
| [本站相关实现](../../src/topics/writers/timelines.ts) | 本站作家主题同样围绕创作者建立年谱，作品发表、出版与传播可以在同一条线上阅读。 |
| 与本站的差异 | 本站对同一作品拆分阶段更有价值。例如《三体》在 2006、2008、2014、2015 年分别有连载、单行本、英文版与获奖记录。直接按事件数统计会把一个作品算多次。 |
| [015 LitMap](015-litmap.md) | LitMap 从地点发现一本书，Composer timelines 从创作者找到同期作品。后者可以直接复用本站已有的作家线。 |

## 本站可验证的改进

将一部作品的阶段串成一条可展开的路径，保留各阶段自己的日期和来源。验收时同时检查“一部作品、四个节点”和不同作家的同年比较。

## 核查依据

[项目说明](https://github.com/Zulko/composer-timelines/blob/870469234eac0bf0fea201dd7df6d0ba4141c92b/README.md) · [数据采集过程与错误案例](https://github.com/Zulko/composer-timelines/blob/870469234eac0bf0fea201dd7df6d0ba4141c92b/docs/write-up.md)
