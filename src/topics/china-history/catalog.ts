import { chinaHistoryBatch202612Sources, chinaHistoryBatch202612EventPatches, chinaHistoryBatch202612Relations } from './batches/2026-12';
import { chanyuanDepthSources, chanyuanSourceReviews, chanyuanDepthEventPatches } from './chanyuan-depth';
import { chibiDepthSources, chibiDepthEventPatches } from './chibi-depth';
import { hanMonopolyDepthSources, hanMonopolyDepthEventPatches } from './han-monopoly-depth';
import { historicalMaps, historicalMapSources } from './historical-maps';
import { idiomBackgroundSources, idiomBackgroundTimeline, idiomBackgroundEventPatches } from './idiom-backgrounds';
import { guanduDepthSources, guanduDepthEventPatches } from './guandu-depth';
import { wangAnshiDepthSources, wangAnshiSourceReviews, wangAnshiDepthEventPatches } from './wang-anshi-depth';
import type {
  Catalog,
  Period,
  Source,
  TimeSpan,
  TimelineEvent,
} from "../../core/types";
import { transitionCollection, transitionEvents, transitionRelations, transitionSources, transitionSourceReviews } from './state-transitions';
import { ancientEvents, ancientSources, ancientEventPatches, ancientRelations } from './ancient-backbone';
import { modernEvents, modernSources, modernEventPatches, modernRelations } from './modern-backbone';
import { historyBackboneCollections, modernReadingPeriods, reviewedPeriodCoverage, earlyQingReadingPeriod } from './backbone-structure';
import { historyReviewedSources, historyReviewedEventPatches } from './reviewed-records';
import { exchangeDepthSources, exchangeDepthEventPatches, exchangeSourceReviews } from './exchange-depth';
import { grandCanalDepthSources, grandCanalSourceReviews, grandCanalDepthEventPatches } from './grand-canal-depth';
import { historyRecommendedResources } from './recommended-resources';
import { xinhaiCollection, xinhaiEntities, xinhaiEvents, xinhaiRelations, xinhaiSources } from './xinhai';

const source = (
  id: string,
  title: string,
  publisher: string,
  url: string,
  type = "机构资料",
): Source => ({ id, title, publisher, url, type, checkedAt: "2026-09-30" });
export const sources: Source[] = [
  ...historicalMapSources,
  ...hanMonopolyDepthSources,
  ...chanyuanDepthSources,
  source(
    "chronology",
    "中国历史纪年简表",
    "中央政府驻港联络办 · 转引中国政府网",
    "https://www.locpg.gov.cn/zggq/2014-01/04/c_125956418.htm",
  ),
  source(
    "columbia",
    "Timeline of Chinese Historical Periods",
    "哥伦比亚大学 Asia for Educators",
    "https://afe.easia.columbia.edu/timelines/china_timeline.htm",
    "教学参考",
  ),
  source(
    "tang-met",
    "Tang Dynasty (618–907)",
    "大都会艺术博物馆",
    "https://www.metmuseum.org/essays/tang-dynasty-618-906",
    "博物馆研究",
  ),
  source(
    "hulao",
    "荥阳这个地，真“虎”啊！",
    "荥阳市人民政府",
    "https://www.xingyang.gov.cn/bmdt/9869939.jhtml",
  ),
  source(
    "xuanwu",
    "626年7月2日 玄武门之变",
    "盐田档案与史志信息网",
    "https://www.yantian.gov.cn/ytdayszxxw/lsjt/content/post_11736532.html",
  ),
  source(
    "turk",
    "新疆的若干历史问题",
    "新疆维吾尔自治区自然资源厅",
    "https://zrzyt.xinjiang.gov.cn/xjgtzy/djgzxx/201910/d13245bdb7b84c1f9c003d3ed82f5b42.shtml",
  ),
  source(
    "buniantu",
    "阎立本步辇图卷",
    "故宫博物院",
    "https://www.dpm.org.cn/collection/paint/234620.html",
    "藏品说明",
  ),
  source(
    "wu-zhou",
    "三尊佛龛",
    "日本国立文化财机构 · 九州国立博物馆",
    "https://emuseum.nich.go.jp/detail?content_base_id=100012&content_part_id=0&content_pict_id=0&langId=zh&webView=",
    "藏品说明",
  ),
  source(
    "talas",
    "A Chronological Outline of Chinese History",
    "哥伦比亚大学 Asia for Educators",
    "https://afe.easia.columbia.edu/mongols/pop/menu/class_timeline.htm",
    "教学参考",
  ),
  source(
    "an-shi",
    "安史之乱：大唐盛衰记（公元755—763年）书目",
    "日本国立情报学研究所 CiNii",
    "https://cir.nii.ac.jp/crid/1971993809808096834",
    "研究书目",
  ),
  source(
    "tax",
    "隋、唐",
    "国家税务总局天津市税务局",
    "https://tianjin.chinatax.gov.cn/11248000000/8000/800001/80000105/20191025153613963.shtml",
  ),
  source(
    "diamond",
    "Buddhist texts: The Diamond Sutra",
    "英国国家图书馆 · 国际敦煌项目",
    "https://idp.bl.uk/discover/learning/buddhism-on-the-silk-roads/articles/buddhism-on-the-ground/buddhist-texts-the-diamond-sutra/",
    "藏品说明",
  ),
  source(
    "song-rivals",
    "Northern Rivals: Liao, Jin, Xi Xia, and the Mongols",
    "哥伦比亚大学 Asia for Educators",
    "https://afe.easia.columbia.edu/songdynasty-module/outside-rivals.html",
    "教学参考",
  ),
  source(
    "caishi",
    "采石之战",
    "上贡井 · 地方融媒体",
    "https://m.gjzc.cn/content/61b477c49e766",
    "历史回顾",
  ),
  ...xinhaiSources,
  ...transitionSources,
  ...ancientSources,
  ...modernSources,
  ...historyReviewedSources,
  ...exchangeDepthSources,
  ...grandCanalDepthSources,
  ...wangAnshiDepthSources,
  ...guanduDepthSources,
  ...chibiDepthSources,
  ...idiomBackgroundSources,
  ...chinaHistoryBatch202612Sources,
].map(s => {
  const reviewed = { ...s, ...(transitionSourceReviews[s.id] || {}), ...(exchangeSourceReviews[s.id] || {}), ...(grandCanalSourceReviews[s.id] || {}), ...(wangAnshiSourceReviews[s.id] || {}), ...(chanyuanSourceReviews[s.id] || {}) };
  return s.id === 'diamond' ? { ...reviewed, checkedAt: '2026-10-24', locator: 'Frontispiece；How and why was it made?；Colophon', version: '本轮核对题记、制作与宗教实践说明，保留年份精度，不将印本年代当作印刷术发明日期。' } : reviewed;
});
const duration = (
  start: number,
  end: number,
  approximate = false,
): TimeSpan => ({
  kind: "duration",
  start: { year: start, ...(approximate ? { approximate: true } : {}) },
  end: { year: end },
});
const period = (
  id: string,
  title: string,
  start: number,
  end: number,
  summary: string,
  extra: Partial<Period> = {},
): Period => ({
  id,
  title,
  time: duration(start, end),
  summary,
  entityIds: [id],
  sourceIds: ["chronology"],
  coverage: "outline",
  ...extra,
});
const legacyPeriods: Period[] = [
  period("xia", "夏", -2070, -1600, "早期王朝的传统纪年。", {
    time: {
      kind: "duration",
      start: { year: -2070, approximate: true },
      end: { year: -1600, approximate: true },
    },
    note: "年代采用参考简表的近似纪年；起源与考古对应关系仍有讨论。",
    sourceIds: ["chronology", "anc-met-bronze"],
  }),
  period(
    "shang",
    "商",
    -1600,
    -1046,
    "从早期王朝进入有文字材料可参照的历史。",
    { time: duration(-1600, -1046, true), sourceIds: ["chronology", "anc-yinxu"] },
  ),
  period(
    "zhou",
    "周与列国",
    -1046,
    -221,
    "展开西周、东周与春秋战国的阅读层级。",
    {
      note: "这是阅读分期，包含战国末期；周王室终结于前256年，不能将前221年当作周王室终年。",
    },
  ),
  period("western-zhou", "西周", -1046, -771, "周的早期阶段。", {
    parentId: "zhou",
    time: { kind: "duration", start: { year: -1046, approximate: true }, end: { year: -771 } },
  }),
  period("eastern-zhou", "东周", -770, -256, "东周王室存续时期。", {
    parentId: "zhou",
  }),
  period("spring-autumn", "春秋", -770, -476, "列国历史的一个分期。", {
    parentId: "zhou",
    note: "春秋与战国的分界存在不同口径；此处采用前476／前475年的分期。",
    sourceIds: ["chronology", "columbia"],
  }),
  period("warring-states", "战国", -475, -221, "列国竞争延续至秦统一。", {
    parentId: "zhou", sourceIds: ["chronology", "nmc-qin-han"],
  }),
  period("qin", "秦", -221, -206, "以秦王朝为线索的历史。", {
    sourceIds: ["columbia", "chronology"],
    note: "终年采用前206年；不同纪年表亦有前207年的记法。",
  }),
  period(
    "han",
    "汉",
    -202,
    220,
    "展开西汉与东汉；其间的政权变化不等于汉连续统治。",
    { coverage: "selected", sourceIds: ["chronology", "nmc-qin-han", "columbia"], note: "起点按前202年称帝口径；所引哥伦比亚大学年表另将汉的起点列为前206年。" },
  ),
  period("western-han", "西汉", -202, 8, "汉的前期。", {
    parentId: "han", coverage: "selected", sourceIds: ["chronology", "nmc-qin-han", "columbia", "anc-nmh-huoquan"],
    note: "这里按参考简表记至公元8年；有资料按新朝建立记至9年。",
  }),
  period("eastern-han", "东汉", 25, 220, "汉的后期。", { parentId: "han" }),
  period(
    "division",
    "三国两晋南北朝",
    220,
    589,
    "多政权并存的阅读分组，展开后使用同一时间刻度。",
    { entityIds: [], coverage: "selected", sourceIds: ["chronology", "columbia", "nmc-division"] },
  ),
  period("wei", "曹魏", 220, 265, "三国中的一个政权。", {
    parentId: "division", sourceIds: ["chronology", "nmc-qin-han"],
  }),
  period("shu", "蜀汉", 221, 263, "三国中的一个政权。", {
    parentId: "division",
  }),
  period("wu", "孙吴", 222, 280, "三国中的一个政权。", {
    parentId: "division",
    sourceIds: ["chronology", "anc-sunwu"],
    note: "起点采用222年改元黄武的分期；受封吴王、改元与229年称帝是不同节点。",
  }),
  period("western-jin", "西晋", 265, 316, "两晋的前期；280年出现短暂统一。", {
    parentId: "division", coverage: "selected", sourceIds: ["chronology", "aja-western-jin"],
  }),
  period("eastern-jin", "东晋", 317, 420, "两晋的后期。", {
    parentId: "division",
  }),
  period("sixteen-kingdoms", "十六国", 304, 439, "多个政权的时期分组。", {
    parentId: "division",
    entityIds: [],
  }),
  period("northern-dynasties", "北朝", 386, 581, "北方诸朝的时期分组。", {
    parentId: "division",
    entityIds: [],
    note: "采用所引纪年简表386年起的分组范围，不将它与439年北魏统一北方的事件日期混为一谈。",
    sourceIds: ["chronology", "anc-northernwei"],
  }),
  period("southern-dynasties", "南朝", 420, 589, "南方诸朝的时期分组。", {
    parentId: "division",
    entityIds: [],
  }),
  period("sui", "隋", 581, 618, "581年建国、589年灭陈，随后扩建南北运输网络。", { coverage: "selected", sourceIds: ["chronology", "nmc-sui-tang", "unesco-grand-canal"] }),
  period("tang", "唐", 618, 907, "从王朝建立、对外往来到战争与制度变化。", {
    sourceIds: ["tang-met", "wu-zhou", "anc-wuzhou-gold-tablet"],
    coverage: "selected",
    note: "总览使用618—907年的唐代分期，内含武周；不表示李唐统治从未中断。",
  }),
  period(
    "wu-zhou",
    "武周",
    690,
    705,
    "武则天称帝时期，作为唐代阅读分期内的独立政权列出。",
    { parentId: "tang", sourceIds: ["wu-zhou", "anc-wuzhou-gold-tablet"], coverage: "selected" },
  ),
  period(
    "five-dynasties",
    "五代十国",
    907,
    979,
    "多个政权的时期分组，与宋初存在交叠。",
    { entityIds: [] },
  ),
  period(
    "song-era",
    "宋辽夏金",
    916,
    1279,
    "展开并行的政权；分组不表示各政权互相隶属。",
    {
      entityIds: [],
      sourceIds: ["chronology", "columbia", "song-rivals"],
      coverage: "selected",
    },
  ),
  period("song", "宋", 960, 1279, "北宋与南宋的整体阅读入口。", {
    parentId: "song-era",
    sourceIds: ["columbia", "chronology"],
    coverage: "selected",
    note: "终年采用哥伦比亚大学年表的1279年；所引纪年简表另将宋的终年列为1276年。",
  }),
  period(
    "northern-song",
    "北宋",
    960,
    1127,
    "宋的前期，与辽、金等政权处于同一时间背景。",
    { parentId: "song", sourceIds: ["columbia", "song-rivals"], coverage: "selected" },
  ),
  period("southern-song", "南宋", 1127, 1279, "宋的后期。", {
    parentId: "song",
    sourceIds: ["columbia"],
    coverage: "selected",
  }),
  period("liao", "辽", 916, 1125, "与宋等政权并存。", {
    parentId: "song-era",
    note: "采用916年建国口径；部分教学资料将起点前推至907年。",
    sourceIds: ["chronology", "song-rivals"],
    coverage: "selected",
  }),
  period("western-xia", "西夏", 1038, 1227, "宋辽夏金时期的一个政权。", {
    parentId: "song-era",
  }),
  period("jin", "金", 1115, 1234, "与宋等政权并存。", {
    parentId: "song-era",
    coverage: "selected",
  }),
  period(
    "yuan",
    "元",
    1271,
    1368,
    "按1271年定国号口径起算，保留与南宋的交叠。",
    { note: "1279年是南宋结束的节点，不等同于元朝定国号之年。", sourceIds: ["chronology", "anc-mongols", "columbia"] },
  ),
  period("ming", "明", 1368, 1644, "从南京建政进入明清制度变迁的阅读线索。", {
    coverage: "selected", sourceIds: ["chronology", "nmc-ming-qing"],
    note: "总览采用明朝通常分期；南明等后续政权尚未展开。",
  }),
  period("qing", "清", 1644, 1912, "按入关至退位分期，追踪通商条约、选官改革与共和转折。", {
    coverage: "selected", sourceIds: ["columbia", "nmc-ming-qing", "xinhai-frus-abdication", "anc-laterjin", "anc-qing-name"],
    note: "1644年是入关口径；1616年后金建立与1636年改国号，另见“后金与入关前的清”分组。",
  }),
  period('late-qing-republic', '清末民初：辛亥革命与共和建政', 1911, 1912,
    '跨政权的专题阅读分期，包含清廷存续、地方起义、南京建政与总统交接。', {
      entityIds: [], coverage: 'selected', sourceIds: ['xinhai-chronology', 'xinhai-frus-overview'],
      note: '阅读分组，不是一个政权；不把共和事件归为清廷内部事件。1912 年两个临时政府的协调与交接分阶段进行。',
    }),
  period('early-republic', '民国初年：1912 建政与交接', 1912, 1912,
    '本版仅展开 1912 年共和建政、总统交接和约法，不代表民国整体存续范围。', {
      time: { kind: 'duration', start: { year: 1912, month: 1, day: 1 }, end: { year: 1912, month: 12, day: 31 } },
      entityIds: [], parentId: 'republican-early', coverage: 'selected', sourceIds: ['xinhai-exhibition', 'xinhai-frus-overview'],
      note: '与清的末期在 1912 年并行；全年阅读范围不表示南京政府一直存续到年底。',
    }),
];

export const periods: Period[] = reviewedPeriodCoverage([...legacyPeriods.flatMap(period => period.id === 'qing' ? [earlyQingReadingPeriod(ancientEvents), period] : [period]), ...modernReadingPeriods(modernEvents)], [...ancientEvents, ...modernEvents]);

const event = (
  id: string,
  title: string,
  year: number,
  category: string,
  periodIds: string[],
  summary: string,
  sourceIds: string[],
  extra: Partial<TimelineEvent> = {},
): TimelineEvent => ({
  id,
  title,
  time: { kind: "point", start: { year } },
  category,
  periodIds,
  entityIds: periodIds.filter(
    (id) => periods.find((p) => p.id === id)?.entityIds.length,
  ),
  summary,
  significance: "将这一节点与前后事件放在一起，可以观察历史变化的节奏。",
  sourceIds,
  tags: [],
  milestone: true,
  ...extra,
});
export const events: TimelineEvent[] = [
  event(
    "qin-unification",
    "秦统一",
    -221,
    "politics",
    ["qin", "warring-states"],
    "秦完成对六国的兼并，以皇帝为中心组织统一国家，推行郡县与文字、货币、度量衡标准。",
    ["nmc-qin-han", "columbia"],
    {
      significance: "从列国竞争转向统一的中央行政体系；秦虽很快灭亡，其制度框架仍是理解汉代调整与继承的起点。",
      details: [
        { label: "统一与制度", text: "前230至前221年间，秦先后兼并六国；其后以皇帝、中央官署与郡县组织统治，并推动多项标准化措施。", sourceIds: ["nmc-qin-han"], locator: "第一单元总述及第一组「秦统一中国」" },
        { label: "阅读重点", text: "哥伦比亚大学年表同时强调中央行政和标准化，而不只把秦统一当作王朝名单上的起点。", sourceIds: ["columbia"], locator: "Annotated Timeline / Qin" },
      ],
      note: "前221年标记兼并六国完成，不代表所有制度从该年才开始或在该年全部完成；保留年份精度。",
    },
  ),
  event(
    "tang-founded",
    "唐朝建立",
    618,
    "politics",
    ["tang"],
    "唐朝的起始节点。",
    ["tang-met"],
    { significance: "从这里进入唐代的制度、战争与文化发展。" },
  ),
  event(
    "hulao",
    "虎牢之战",
    621,
    "battle",
    ["tang"],
    "李世民在虎牢一带击败窦建德军队。",
    ["hulao"],
    {
      significance: "这是唐初统一进程中的重要战役。",
      details: [
        { label: "参战方", text: "唐军、窦建德军" },
        { label: "地点", text: "虎牢关一带，今河南荥阳" },
      ],
      note: "首版保留年份；不采用回顾文章中的兵力数字作为确定事实。",
    },
  ),
  event(
    "xuanwu",
    "玄武门之变",
    626,
    "politics",
    ["tang"],
    "李世民发动宫廷政变，随后取得皇位。",
    ["xuanwu"],
    {
      significance: "唐初皇位继承格局发生改变。",
      note: "此处仅按年展示，不混用传统历法与现代日期换算。",
    },
  ),
  event(
    "eastern-turks",
    "唐击败东突厥",
    630,
    "battle",
    ["tang"],
    "唐军击败东突厥汗国。",
    ["turk"],
    {
      significance: "这是唐初北方军事关系中的重要节点。",
      details: [{ label: "参战方", text: "唐、东突厥" }],
    },
  ),
  event(
    "wencheng",
    "文成公主入藏",
    641,
    "diplomacy",
    ["tang"],
    "文成公主与松赞干布联姻。",
    ["buniantu"],
    {
      significance: "提供理解唐与吐蕃交往的一条线索。",
      details: [{ label: "关联对象", text: "唐、吐蕃、文成公主、松赞干布" }],
    },
  ),
  event(
    "wu-emperor",
    "武则天称帝",
    690,
    "politics",
    ["tang", "wu-zhou"],
    "武则天进入称帝时期。",
    ["wu-zhou"],
    { significance: "唐代整体分期内部的政权变化应单独呈现。" },
  ),
  event(
    "xuanzong",
    "唐玄宗即位",
    712,
    "politics",
    ["tang"],
    "唐玄宗开始其统治。",
    ["tang-met"],
    {
      milestone: false,
      significance: "为观察八世纪唐代政治与文化变化提供一个时间参照。",
    },
  ),
  event(
    "talas",
    "怛罗斯之战",
    751,
    "battle",
    ["tang"],
    "唐军在中亚怛罗斯战役中败于阿拉伯军队。",
    ["talas"],
    {
      significance: "展示唐代军事活动与中亚历史的交汇。",
      note: "不将战役结果直接等同于丝绸之路交流的终结。",
    },
  ),
  event(
    "an-shi",
    "安史之乱",
    755,
    "war",
    ["tang"],
    "755—763年的持续战争削弱了唐廷权力。",
    ["an-shi", "tang-met"],
    {
      time: duration(755, 763),
      significance: "是理解唐代中后期政治变化的重要背景。",
      note: "这是持续战争，单列于“战争与动乱”，不当作单场战役。书目用于核对起止年份；影响概述参考博物馆研究。",
    },
  ),
  event(
    "two-tax",
    "推行两税法",
    780,
    "institution",
    ["tang"],
    "780年，杨炎主持推行两税法，赋税计征由以人丁为主转向土地、财产等依据。",
    ["tax"],
    {
      significance: "土地与户口条件变化后，原有租庸调制度难以维持财政。两税法展示国家如何调整征收办法，而不只是一次皇帝更替。",
      details: [
        { label: "为什么调整", text: "税务机构所引研究说明，均田制受损、农民授田不足等变化，使原有赋役义务难以承担，朝廷财政收入下降。", sourceIds: ["tax"], locator: "正文均田制变化与财政危机段" },
        { label: "调整了什么", text: "780年由杨炎主持改革，以户为单位按土地和财产计征，区别于此前以人丁为基本依据的租庸调。", sourceIds: ["tax"], locator: "正文唐德宗建中元年及地税、户税段" },
        { label: "编辑解读：从谁来负担看制度", text: "比起只记税制名称，更值得追问国家按什么识别纳税人、土地和财产怎样进入征收依据，以及不同家庭承受什么后果。财政收入增加与个体负担改善不是同一判断；讲座可帮助理解背景，不能代替各地实施证据。", editorial: true },
      ],
      note: "税务机构网页转引研究，不是780年法令原件；只说明计征依据的变化，不据此断言税负普遍减轻或把改革归结为安史之乱的单一结果。",
    },
  ),
  event(
    "diamond-sutra",
    "有纪年的《金刚经》刻本",
    868,
    "culture",
    ["tang"],
    "现存这一完整雕版印刷卷子具有868年的题记。",
    ["diamond"],
    {
      significance: "把印刷技术、宗教实践与私人资助放在同一件实物中，理解文本如何制作和传播。",
      details: [
        { label: "题记证明什么", text: "国际敦煌项目据卷末题记说明，此本由王玠出资为父母印造，纪年为868年。题记支持这件印本的年代，不能据此认定印刷术就在该年发明。", sourceIds: ["diamond"], locator: "Colophon from the Diamond Sutra；末段earlier examples of printing" },
        { label: "不只是抽象的技术发明", text: "该卷以雕版分别印制后接成横卷，卷首有说法图。机构解说将复制、传播佛经与佛教积累功德的实践相联系，展现出资者、制作技术与信仰需求的结合。", sourceIds: ["diamond"], locator: "The Diamond Sutra frontispiece；How and why was it made?；Colophon" },
        { label: "编辑解读：沿着一件实物提问", text: "读这件印本，可以依次看图像、接纸与题记，再问谁出钱、给谁看、为什么值得复制。这样能把技术史放回人的活动中，而不是只争一个“世界第一”的标签。", editorial: true },
      ],
      note: "这是存世有纪年印本的证据，不是印刷术发明年份。",
    },
  ),
  event(
    "tang-ended",
    "唐朝结束",
    907,
    "politics",
    ["tang", "five-dynasties"],
    "总览从唐代转入五代十国时期。",
    ["chronology", "tang-met"],
    { significance: "朝代边界与区域政权演变需要分层阅读。" },
  ),
  event(
    "song-founded",
    "宋朝建立",
    960,
    "politics",
    ["song", "northern-song"],
    "宋朝的起始节点。",
    ["columbia"],
    { significance: "宋的时间范围与辽、西夏、金等政权交叠。" },
  ),
  event(
    "chanyuan",
    "澶渊之盟",
    1005,
    "diplomacy",
    ["song", "northern-song", "liao"],
    "宋与辽达成和约，宋向辽支付岁币。",
    ["song-rivals"],
    {
      significance: "同一事件同时关联宋与辽，两条时间线引用同一记录。",
      note: "年份按公元1005年记；传统纪年中的年末与公历年初可能造成不同标注。",
    },
  ),
  event(
    "liao-ended",
    "辽结束",
    1125,
    "politics",
    ["liao", "jin"],
    "金击败辽，区域政权格局发生变化。",
    ["song-rivals"],
    { significance: "政权的先后关系与并存关系需要放在同一刻度下观察。" },
  ),
  event(
    "southern-song-start",
    "进入南宋时期",
    1127,
    "politics",
    ["song", "northern-song", "southern-song", "jin"],
    "宋的历史进入南宋阶段。",
    ["columbia", "song-rivals"],
    { significance: "同一年可以是一个分期的结束，也是另一个分期的开始。" },
  ),
  event(
    "caishi",
    "采石之战",
    1161,
    "battle",
    ["song", "southern-song", "jin"],
    "虞允文组织宋军，在采石阻止金军渡江。",
    ["caishi"],
    {
      significance: "这场宋金战役可以从南宋或金的时间线进入。",
      details: [
        { label: "参战方", text: "南宋、金" },
        { label: "地点", text: "采石，今安徽马鞍山一带" },
      ],
      note: "采用年份精度，不在首版给出争议兵力或伤亡统计。",
    },
  ),
  event(
    "yuan-named",
    "元朝定国号",
    1271,
    "politics",
    ["yuan"],
    "元朝分期按定国号之年起算。",
    ["chronology", "talas"],
    { significance: "与南宋结束的1279年分开记录。" },
  ),
  event(
    "song-ended",
    "南宋结束",
    1279,
    "politics",
    ["song", "southern-song", "yuan"],
    "南宋结束，元的统治进入新的阶段。",
    ["columbia", "song-rivals"],
    { significance: "王朝建立与完成征服不是同一个日期。" },
  ),
  ...xinhaiEvents,
  ...transitionEvents,
  ...ancientEvents,
  ...modernEvents,
].map(event => ({
  ...event,
  ...(ancientEventPatches[event.id] || {}),
  ...(modernEventPatches[event.id] || {}),
  ...(historyReviewedEventPatches[event.id] || {}),
  ...(exchangeDepthEventPatches[event.id] || {}),
  ...(grandCanalDepthEventPatches[event.id] || {}),
  ...(wangAnshiDepthEventPatches[event.id] || {}),
  ...(guanduDepthEventPatches[event.id] || {}),
  ...(chibiDepthEventPatches[event.id] || {}),
  ...(idiomBackgroundEventPatches[event.id] || {}),
  ...(hanMonopolyDepthEventPatches[event.id] || {}),
  ...(chanyuanDepthEventPatches[event.id] || {}),
  ...(chinaHistoryBatch202612EventPatches[event.id] || {}),
  ...(historicalMaps[event.id] ? { maps: historicalMaps[event.id] } : {}),
  ...(historyRecommendedResources[event.id] ? { recommendedResources: [...historyRecommendedResources[event.id], ...(wangAnshiDepthEventPatches[event.id]?.recommendedResources || []), ...(chinaHistoryBatch202612EventPatches[event.id]?.recommendedResources || [])] } : {}),
}));
const backboneCollections = historyBackboneCollections();
export const chinaHistory: Catalog = {
  topic: {
    periodLabel: "朝代与时期",
    periodSegment: "dynasties",
    shortcuts: [
      { title: "通史总览", path: "/china-history/" },
      { title: "从夏商周到当代", path: "/china-history/collections/china-through-the-ages/" },
      { title: "战役与战争转折", path: "/china-history/collections/wars-and-turning-points/" },
      { title: "成语故事的历史背景", path: idiomBackgroundTimeline.path },
      { title: "统一、分裂与制度转型", path: transitionCollection.path },
      { title: "从唐朝开始", path: "/china-history/dynasties/tang/" },
      { title: "看宋辽夏金并存", path: "/china-history/dynasties/song-era/" },
      { title: "跨朝代战役", path: "/china-history/themes/battles/" },
      { title: "辛亥革命 1911—1912", path: xinhaiCollection.path },
    ],
    id: "china-history",
    title: "中国历史",
    path: "/china-history/",
    description: "从夏商周到当代，沿重要战役、政权更替、制度和社会转型读中国历史。",
    coverage:
      "贯穿夏商周至当代的通史主干，收录重要战役、长期战争、制度与社会转折；史实、编辑解读和相关节目分开呈现。各时期深度不一，仍非无遗漏的历史数据库。",
    categories: [
      { id: "politics", title: "政治与更替" },
      { id: "battle", title: "重大战役" },
      { id: "war", title: "战争与动乱" },
      { id: "institution", title: "制度与经济" },
      { id: "culture", title: "文化与技术" },
      { id: "diplomacy", title: "交流与外交" },
    ],
  },
  periods,
  events,
  sources,
  timelines: [...backboneCollections, idiomBackgroundTimeline, transitionCollection, xinhaiCollection],
  relations: [...transitionRelations, ...xinhaiRelations, ...ancientRelations, ...modernRelations, ...chinaHistoryBatch202612Relations],
  entities: [...periods
    .filter((p) => p.entityIds.length)
    .map((p) => ({
      id: p.id,
      name: p.title,
      type: "历史对象",
      sourceIds: p.sourceIds,
    })), ...xinhaiEntities],
};
