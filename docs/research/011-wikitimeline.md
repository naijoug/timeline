# 011 · WikiTimeline

[返回排名与横向比较](README.md) · [wenzhenl/wikitimeline](https://github.com/wenzhenl/wikitimeline) · **57 Stars** · 2026-12-12 12:37:49 UTC

## 读者临时想到两个人，怎样马上比较他们的经历？

搜索维基百科词条，用自动补全确认对象。可连续加入多个对象再生成时间线，仓库以李白和杜甫为例。

生成后并排浏览各条时间线，缩放或滚动查看同一时期。每列保留人物身份，便于回答“另一人当时在哪里”。

**资料与局限**　项目配置涉及 Gemini 与 Vercel KV。抽取结构要求标题、描述、开始日期和评分，这组必填字段没有逐项引文定位。若用于史料研究，仍需回读原条目和所引材料。

## 横向对照

| 比较对象 | 观察 |
| --- | --- |
| [本站相关实现](../../src/core/timelines.ts) | 本站 AI、中国历史和作家主题同样允许用户选择多条阅读路径。 |
| 与本站的差异 | 本站把所选线路取并集，同一事件只出现一次。WikiTimeline 保留各列，读者更容易看出某年哪一列为空。本站现有目录可直接支持小范围比较，无需引入在线生成。 |
| [013 Composer timelines](013-composer-timelines.md) | Composer timelines 预先建立人物资料库，读者在已有名单里选择。WikiTimeline 把选题权进一步交给读者，代价是每个新词条都涉及抽取质量。 |

## 本站可验证的改进

先支持两条作家线并排，用 2020 年的《低智商犯罪》和《两京十五日》检验按年对齐。切回合并视图后事件数和选中的年份应保持一致。

## 核查依据

[项目说明](https://github.com/wenzhenl/wikitimeline/blob/f76be3f79618027346c61b474514d61b0080454a/README.md) · [模型输出字段](https://github.com/wenzhenl/wikitimeline/blob/f76be3f79618027346c61b474514d61b0080454a/app/constants/gemini/timelineSchema.ts)
