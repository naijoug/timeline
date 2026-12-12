# 007 · PHP Timeline

[返回排名与横向比较](README.md) · [JetBrains/php-timeline](https://github.com/JetBrains/php-timeline) · **226 Stars** · 2026-12-12 12:37:44 UTC

## 一个特性被接受时，读者能否判断它何时才可用？

从 PHP 纪念年表按日期查找，记录既包括语言特性，也包括工具版本与发布计划。它把一个语言社区的不同活动放在同一时间线上。

抽查 JSON，PHP 8 属性提案接受记录指向 RFC，PhpStorm 条目指向产品博客，另有指向排期的事件。部分描述直接给代码片段。

**资料与局限**　记录使用日期、标题、链接、说明和优先级。贡献说明主要接受日期、链接等小修正，网站动态扩充被列为后续可能性。

## 横向对照

| 比较对象 | 观察 |
| --- | --- |
| [本站相关实现](../../src/topics/programming-languages/go-iteration-history.ts) | 本站的编程语言主题也记录语言设计、版本及相关材料，并能沿语言对象追踪多次发布。 |
| 与本站的差异 | 单语言年表容得下工具与社区细节。本站横跨多门语言，还要说明变化的基线、改进与代价，事件标题需让读者分清所处阶段。 |
| [014 Programming Language Timeline Website](014-programming-language-timeline.md) | 语言诞生年表方便第一次认识一门语言。PHP Timeline 则能解释为什么“提案被接受”和“正式发布”有两个日期。 |

## 本站可验证的改进

为语言节点试加“提案通过、标准发布、实现发布”标签，以 Go 1.22 和 1.23 检查同一语言的相邻版本能否区分。未找到提案日期时保留已核实的发布日。

## 核查依据

[项目说明](https://github.com/JetBrains/php-timeline/blob/aa7562df5da09538ab4be7e3b2224cadb837b007/README.md) · [RFC、工具及排期样本](https://github.com/JetBrains/php-timeline/blob/aa7562df5da09538ab4be7e3b2224cadb837b007/php-timeline.json#L1-L30)
