import type { EventRelation, Source, TimelineEvent } from '../../../core/types';

export const chinaHistoryBatch202612CheckedAt = '2026-12-11';

export const chinaHistoryBatch202612Sources: Source[] = [
  {
    id: 'shiji-baiqi-wangjian',
    title: '《史记·白起王翦列传》',
    publisher: '司马迁撰 · 中国哲学书电子化计划（ctext.org）',
    url: 'https://ctext.org/shiji/bai-qi-wang-jian-lie-zhuan/zhs',
    type: '古代史书',
    checkedAt: chinaHistoryBatch202612CheckedAt,
    locator: '秦昭王四十七年长平反间易将、阴使白起为上将军、断粮分军与杀俘；五十年十一月武安君自杀段',
    version: '定向核读电子转录；与《廉颇蔺相如列传》及《六国年表》对照阅读，不将传世兵力与杀俘数字当作现代统计核实值。',
  },
  {
    id: 'shiji-lianpo-linxiangru',
    title: '《史记·廉颇蔺相如列传》',
    publisher: '司马迁撰 · 中国哲学书电子化计划（ctext.org）',
    url: 'https://ctext.org/shiji/lian-po-lin-xiang-ru-lie-zhuan/zh',
    type: '古代史书',
    checkedAt: chinaHistoryBatch202612CheckedAt,
    locator: '赵孝成王七年廉颇固壁不战、赵括代将悉更约束、白起详败走绝粮道、四十余日军饿与战后燕赵鄗之战段',
  },
  {
    id: 'shiji-xiangyu-benji',
    title: '《史记·项羽本纪》',
    publisher: '司马迁撰 · 中国哲学书电子化计划（ctext.org）',
    url: 'https://ctext.org/shiji/xiang-yu-ben-ji/zhs',
    type: '古代史书',
    checkedAt: chinaHistoryBatch202612CheckedAt,
    locator: '汉五年诸侯会师垓下（周殷叛楚、刘贾、彭越合兵）、夜闻四面楚歌、突围至东城与乌江自刎段',
    version: '定向核读电子转录；区分传世史书记述、后世文学演绎与“东城/乌江”地望讨论。',
  },
];

export const chinaHistoryBatch202612EventPatches: Record<string, Partial<TimelineEvent>> = {
  changping: {
    significance: '长平之战重创赵国主力并改变战国后期秦与东方列国的力量条件，但秦距最终统一仍隔近四十年、经历多轮战事与政治波折；战事过程与伤亡数字须结合史料性质分层阅读。',
    sourceIds: ['anc-changping', 'shiji-baiqi-wangjian', 'shiji-lianpo-linxiangru'],
    note: '年份采用前260年通行口径。《史记》本传记“数十万人”，《六国年表》记“四十五万”，均属传世史书叙事口径，不作为现代统计学核实数字。',
    details: [
      {
        label: '对峙与易将：从廉颇固壁到秦行反间',
        text: '《史记·廉颇蔺相如列传》与《白起王翦列传》合观可见，秦赵初在长平相距时，廉颇因前期失利转为固壁不战以消耗秦军；秦相范雎（应侯）遣人赴赵行千金反间，称秦独畏赵括，赵王遂以赵括代廉颇。秦闻赵易将后秘密改任白起为上将军，形成战局转折的指挥前提。',
        sourceIds: ['shiji-baiqi-wangjian', 'shiji-lianpo-linxiangru'],
        locator: '两传“反间易将”“阴使武安君白起为上将军”段',
      },
      {
        label: '战局转折：绝粮道、分军为二与降卒被杀',
        text: '《廉颇蔺相如列传》记赵括代将后“悉更約束，易置军吏”，白起遂纵奇兵佯败诱敌、切断赵军粮道并将其分割为二。赵军断粮四十余日，赵括率锐卒突围战死，余部降秦后遭坑杀；白起晚年自杀前亦在《白起王翦列传》中自言长平诈坑降卒之事。',
        sourceIds: ['shiji-lianpo-linxiangru', 'shiji-baiqi-wangjian'],
        locator: '“绝其粮道，分断其军为二”“四十余日，军饿”及白起自杀段',
      },
      {
        label: '史源边界与后续：不是一战定统一',
        text: '遗址保护规划与《史记》共同指向前260年的惨烈决战，但“数十万”或“四十五万”属于传世史书记述而非现代实测人数。战后秦军围攻邯郸未能即克，白起于前257年被赐死，数年后廉颇仍曾在鄗击败燕军；长平重创了赵国青壮力量，却并未让秦在当年直接完成统一。',
        sourceIds: ['anc-changping', 'shiji-baiqi-wangjian', 'shiji-lianpo-linxiangru'],
        locator: '遗址规划概述；《白起王翦列传》围邯郸与赐死段；《廉颇蔺相如列传》鄗之战段',
      },
      {
        label: '编辑总结：把战略消耗、补给线与史书数字分开看',
        text: '读长平之战，不必只停留在“纸上谈兵”的个人标签，更值得追踪上党归属引发的长期消耗、双方换帅背后的政治压力，以及白起切断粮道如何让数十日围困决定胜负。这是本站建议的阅读视角，不替代专门军事史与考古研究。',
        editorial: true,
      },
    ],
    recommendedResources: [
      {
        id: 'changping-shiji-reading',
        title: '《史记·白起王翦列传》长平之战原文对读',
        creator: '司马迁',
        series: '中国哲学书电子化计划（ctext.org）',
        kind: 'article',
        url: 'https://ctext.org/shiji/bai-qi-wang-jian-lie-zhuan/zhs',
        checkedAt: chinaHistoryBatch202612CheckedAt,
        match: '与《廉颇蔺相如列传》并读，对照秦方反间、密换白起与战后邯郸之围的连续过程。',
        locator: '秦昭王四十七年至五十年段',
        scopeNote: '传世电子转录文本，适合核对主干叙事与人物言行；伤亡人数与地理细节应另结合考古与专题研究。',
      },
    ],
  },
  gaixia: {
    significance: '垓下之战使楚汉长达数年的政权竞争进入决定性结局，直接衔接着随后的汉朝称帝建政；阅读时需区分《史记》主干记载与后世文学渲染。',
    sourceIds: ['anc-gaixia', 'shiji-xiangyu-benji'],
    note: '年份采用前202年通行口径；不把后世文学化的“十面埋伏”当作逐项证实的作战部署，同时保留史书中“东城”与“乌江”并见的地理叙述。',
    details: [
      {
        label: '合围形成：诸侯联军会师垓下',
        text: '《史记·项羽本纪》记汉军与诸侯合兵追击楚军：大司马周殷叛楚，举九江兵随刘贾、彭越会师垓下，楚军兵少食尽、被汉及诸侯兵重重包围。决战格局并非单场偶然交锋，而是前期鸿沟议和破裂与多路诸侯倒向刘邦后的总汇合。',
        sourceIds: ['shiji-xiangyu-benji'],
        locator: '汉五年“大司马周殷叛楚……皆会垓下”段',
      },
      {
        label: '士气瓦解与突围：夜闻楚歌与东城、乌江终局',
        text: '《项羽本纪》记项羽夜闻汉军四面皆楚歌，误以为汉已尽得楚地，遂饮帐中歌《垓下歌》，率八百余骑溃围南渡淮水。随后退至阴陵迷道、东城陷入重围，最终于乌江边自刎。史书中既有“乌江自刎”的详细叙述，他处亦见“身死东城”的记法，现代研究多指出东城为县、乌江为亭，二者属不同行政层级的地望表述而非必然矛盾。',
        sourceIds: ['shiji-xiangyu-benji', 'anc-gaixia'],
        locator: '《项羽本纪》四面楚歌、溃围南出、东城与乌江段；固镇遗址说明',
      },
      {
        label: '编辑总结：把军事合围、同盟重组与建汉进程连起来看',
        text: '把巨鹿之战、楚汉分封与垓下之战放进同一条时间线，可以看到项羽从军事破秦到失去诸侯同盟的政治逆转；“四面楚歌”之所以生效，前提是兵少食尽与外援断绝。不以单一戏剧桥段替代完整的联盟与补给分析。',
        editorial: true,
      },
    ],
    recommendedResources: [
      {
        id: 'gaixia-shiji-reading',
        title: '《史记·项羽本纪》垓下合围与突围原文',
        creator: '司马迁',
        series: '中国哲学书电子化计划（ctext.org）',
        kind: 'article',
        url: 'https://ctext.org/shiji/xiang-yu-ben-ji/zhs',
        checkedAt: chinaHistoryBatch202612CheckedAt,
        match: '对照诸侯会师、四面楚歌、渡淮突围至东城与乌江的完整叙事脉络。',
        locator: '汉五年垓下至乌江段',
        scopeNote: '传世电子转录文本；《垓下歌》与细节对白具史传文学色彩，阅读时与遗址考古说明分开辨识。',
      },
    ],
  },
};

export const chinaHistoryBatch202612Relations: EventRelation[] = [
  {
    id: 'changping-to-qin-unification',
    fromEventId: 'changping',
    toEventId: 'qin-unification',
    label: '重创赵国主力并改变战国后期力量对比，但距秦最终统一仍隔近四十年',
    sourceIds: ['shiji-baiqi-wangjian', 'shiji-lianpo-linxiangru'],
    locator: '长平破赵后仍历邯郸之围、白起赐死及后世兼并六国，非一战即统一',
    note: '强调力量条件转折而非线性决定论，保留前260年至前221年间的多轮战事跨度。',
  },
  {
    id: 'julu-to-gaixia',
    fromEventId: 'julu',
    toEventId: 'gaixia',
    label: '项羽由巨鹿破秦主力走向主导分封，五年后在垓下被诸侯联军合围败亡',
    sourceIds: ['shiji-xiangyu-benji'],
    locator: '《史记·项羽本纪》巨鹿救赵至垓下败亡的楚汉兴衰主线',
  },
];
