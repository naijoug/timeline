# 014 · Programming Language Timeline Website

[返回排名与横向比较](README.md) · [osbc2022/programming-language-timeline-website](https://github.com/osbc2022/programming-language-timeline-website) · **5 Stars** · 2026-12-12 12:37:51 UTC

## 刚开始学习编程语言史，如何快速扫一遍名称与年代？

页面按一条纵轴呈现简短的编程语言介绍。卡片的日期可以是年份，也可以是一段时间，适合连续浏览。

脚本遍历数组，根据条目奇偶交替安排左右位置，卡片直接显示名称和描述。两边仅用于排版，无法由位置判断语言家族或影响关系。

**资料与局限**　抽查数据文件，日期是展示字符串，渲染脚本沿用数组顺序。样本开头的日期顺序并非严格递增，因此不能仅凭卡片位置判断时间先后。首批条目也没有独立来源字段。

## 横向对照

| 比较对象 | 观察 |
| --- | --- |
| [本站相关实现](../../src/topics/programming-languages/presentation.ts) | 本站同样需要让初学者快速把语言名称与大致年代对应起来。 |
| 与本站的差异 | 本站对日期做结构化校验与排序，并能区分同一语言的多个版本。若要压缩首屏，可减少每张卡的文字，保留版本标识、原始日期精度和详情入口。 |
| [007 PHP Timeline](007-php-timeline.md) | PHP Timeline 深挖一个生态，读者会遇到 RFC、工具和版本。这里用极简卡片跨语言扫读，能够承担概览层。 |

## 本站可验证的改进

试做“每种语言最早收录节点”视图，清楚标出该日期代表哪种事件。以 FORTRAN I 交付记录检查读者是否会误解为语言诞生日。

## 核查依据

[项目说明](https://github.com/osbc2022/programming-language-timeline-website/blob/02d6131566ac660b9daa44525c8dcafd4917318b/.github/README.md) · [卡片生成逻辑](https://github.com/osbc2022/programming-language-timeline-website/blob/02d6131566ac660b9daa44525c8dcafd4917318b/js/index.js) · [日期与简介样本](https://github.com/osbc2022/programming-language-timeline-website/blob/02d6131566ac660b9daa44525c8dcafd4917318b/js/data.js#L1-L18)
