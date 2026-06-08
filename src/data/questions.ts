/**
 * 20 道六维沉浸式题目
 * 每道题覆盖 2-3 个维度，选项携带六维权重
 *
 * 维度：personality | hobby | style | color | subtype | species
 */

export interface DimensionWeights {
  personality?: Partial<Record<string, number>>;
  hobby?: Partial<Record<string, number>>;
  style?: Partial<Record<string, number>>;
  color?: Partial<Record<string, number>>;
  subtype?: Partial<Record<string, number>>;
  species?: Partial<Record<string, number>>;
}

export interface QuestionOption {
  text: string;
  weights: DimensionWeights;
}

export interface Question {
  id: number;
  text: string;
  options: QuestionOption[];
}

export const QUESTIONS: Question[] = [
  // ══════════ Q1: 性格 + 爱好 ══════════
  {
    id: 1,
    text: '阳光明媚的周末，你踏上无人岛。第一件事想做什么？',
    options: [
      { text: '🏋️ 换上运动服绕岛跑一圈，感受海风！',
        weights: { personality: { jock: 3 }, hobby: { Fitness: 4 }, style: { Active: 2 } } },
      { text: '📚 找棵椰子树，在树荫下翻开带来的小说',
        weights: { personality: { normal: 3 }, hobby: { Education: 4 }, style: { Simple: 2 } } },
      { text: '🛋️ 铺开野餐垫，躺下来晒太阳，什么都不想',
        weights: { personality: { lazy: 3 }, hobby: { Play: 4 }, style: { Simple: 2 } } },
      { text: '🌿 拿起捕虫网和钓竿，探索岛上的每一寸土地',
        weights: { personality: { smug: 2 }, hobby: { Nature: 4 }, style: { Active: 2 } } },
    ],
  },
  // ══════════ Q2: 性格 + 风格 ══════════
  {
    id: 2,
    text: '新邻居搬来了！你会怎么欢迎 TA？',
    options: [
      { text: '💪 "嗨！要不要一起去健身？我每天早上跑十圈！"',
        weights: { personality: { jock: 3 }, style: { Active: 3 } } },
      { text: '🎩 "欢迎来到我们美丽的岛屿，需要我带你参观吗？"',
        weights: { personality: { smug: 3 }, style: { Elegant: 3 } } },
      { text: '🛡️ "有什么需要帮忙的尽管说，别客气！"',
        weights: { personality: { sisterly: 3 }, style: { Simple: 2 } } },
      { text: '😴 "啊…欢迎…等我吃完这包零食再聊…"',
        weights: { personality: { lazy: 3 }, style: { Cute: 2 } } },
    ],
  },
  // ══════════ Q3: 性格 + 气质 ══════════
  {
    id: 3,
    text: '篝火晚会上，岛民们围坐在一起。你更想做什么？',
    options: [
      { text: '🎤 站出来带动气氛，唱歌跳舞嗨翻全场！',
        weights: { personality: { peppy: 3 }, subtype: { A: 3 } } },
      { text: '🍢 主动负责烧烤，确保每个人都有吃的',
        weights: { personality: { sisterly: 3 }, subtype: { A: 2 } } },
      { text: '🌙 坐在一边静静欣赏火光，偶尔和大家聊两句',
        weights: { personality: { normal: 2, cranky: 1 }, subtype: { B: 3 } } },
      { text: '💅 把握机会展示今天精心搭配的晚会穿搭',
        weights: { personality: { snooty: 3 }, subtype: { B: 2 } } },
    ],
  },
  // ══════════ Q4: 性格 + 风格 + 色彩 ══════════
  {
    id: 4,
    text: '如果有机会登上时尚杂志，你希望自己出现在哪个版面？',
    options: [
      { text: '🎩 "优雅绅士" — 西装革履，品味不凡',
        weights: { personality: { smug: 3 }, style: { Elegant: 3 }, color: { Black: 2, Gray: 2 } } },
      { text: '💅 "时尚先锋" — 前卫大胆，引领潮流',
        weights: { personality: { snooty: 3 }, style: { Gorgeous: 3 }, color: { Purple: 2, Pink: 2 } } },
      { text: '💪 "运动达人" — 阳光活力，健康美',
        weights: { personality: { jock: 3 }, style: { Active: 3 }, color: { Red: 2, Blue: 2 } } },
      { text: '🌿 "生活美学" — 简单自然，岁月静好',
        weights: { personality: { normal: 2, cranky: 1 }, style: { Simple: 3 }, color: { Beige: 2, Green: 2 } } },
    ],
  },
  // ══════════ Q5: 风格 + 色彩 ══════════
  {
    id: 5,
    text: '如果要重新布置你的房间，你会选择什么风格？',
    options: [
      { text: '🎀 满满都是可爱的玩偶和粉色系装饰',
        weights: { style: { Cute: 4 }, color: { Pink: 3, White: 1 }, personality: { peppy: 2 } } },
      { text: '🌲 原木家具 + 绿植，像住在森林小屋里',
        weights: { style: { Simple: 3 }, color: { Green: 3, Brown: 2 }, personality: { normal: 2 } } },
      { text: '👑 水晶吊灯、天鹅绒沙发，奢华到每个角落',
        weights: { style: { Gorgeous: 4 }, color: { Purple: 2, Red: 1 }, personality: { snooty: 2 } } },
      { text: '🖤 黑白灰工业风，干练利落不拖泥带水',
        weights: { style: { Cool: 4 }, color: { Black: 2, Gray: 2 }, personality: { cranky: 1 } } },
    ],
  },
  // ══════════ Q6: 性格 + 爱好 + 气质 ══════════
  {
    id: 6,
    text: '你辛苦做的一件事被别人误解了，你的反应是？',
    options: [
      { text: '💪 "我做给你看！" — 用行动证明，不服来比一比',
        weights: { personality: { jock: 3 }, hobby: { Fitness: 2 }, subtype: { A: 2 } } },
      { text: '🛡️ "无所谓，我问心无愧就行" — 不在乎别人怎么想',
        weights: { personality: { sisterly: 3 }, subtype: { A: 2 } } },
      { text: '😤 "哼，不懂就算了" — 嘴上强硬，心里其实有点受伤',
        weights: { personality: { cranky: 3 }, subtype: { B: 2 } } },
      { text: '😊 "没关系，可能是我没表达清楚" — 温和解释，不想冲突',
        weights: { personality: { normal: 3 }, hobby: { Education: 2 }, subtype: { B: 2 } } },
    ],
  },
  // ══════════ Q7: 爱好 + 风格 + 气质 ══════════
  {
    id: 7,
    text: '岛上发现了一只受伤的小鸟，你会怎么做？',
    options: [
      { text: '🌸 小心翼翼地把它抱回家，用柔软毛巾裹好，细心照料',
        weights: { hobby: { Nature: 3 }, style: { Cute: 2 }, subtype: { B: 2 }, personality: { normal: 2 } } },
      { text: '📋 立刻查手册，快速判断伤情，用最有效的方法处理',
        weights: { hobby: { Education: 3 }, style: { Simple: 2 }, subtype: { A: 2 } } },
      { text: '📢 赶紧找来全岛的邻居帮忙，大家一起想办法',
        weights: { hobby: { Play: 2 }, personality: { sisterly: 2, peppy: 2 }, subtype: { A: 1 } } },
      { text: '🎨 一边照顾它一边给它画素描，记录下这个小生命',
        weights: { hobby: { Fashion: 2, Nature: 2 }, style: { Elegant: 2 }, subtype: { B: 2 } } },
    ],
  },
  // ══════════ Q8: 性格 + 气质 ══════════
  {
    id: 8,
    text: '朋友心情不好，来找你倾诉。你通常怎么做？',
    options: [
      { text: '🎩 "来杯红茶，坐下来慢慢说" — 优雅地倾听，偶尔给出精辟见解',
        weights: { personality: { smug: 3 }, subtype: { B: 2 } } },
      { text: '⭐ "别难过啦！我带你去做点好玩的事转移注意力！"',
        weights: { personality: { peppy: 3 }, subtype: { A: 3 } } },
      { text: '😤 "谁欺负你了？告诉我是谁" — 虽然语气凶但很护短',
        weights: { personality: { cranky: 3 }, subtype: { B: 1 } } },
      { text: '🛡️ 不说话，递上一杯热饮，坐在旁边陪着',
        weights: { personality: { normal: 2, sisterly: 2 }, subtype: { B: 2 } } },
    ],
  },
  // ══════════ Q9: 性格 + 爱好 ══════════
  {
    id: 9,
    text: '岛民们要给你办生日派对！你希望这个派对是什么样的？',
    options: [
      { text: '🎉 超级大派对！邀请所有人，热闹到整座岛都听得见',
        weights: { personality: { peppy: 3 }, hobby: { Play: 3 } } },
      { text: '🍰 温馨小聚，三五好友围坐，聊聊天吃蛋糕就很幸福',
        weights: { personality: { normal: 3 }, hobby: { Nature: 2 } } },
      { text: '🎻 高雅精致的晚宴，每人穿着正装，品尝美食配美乐',
        weights: { personality: { smug: 2, snooty: 2 }, hobby: { Music: 3 } } },
      { text: '😴 啊？今天是我生日？— 完全忘记了',
        weights: { personality: { lazy: 3 }, hobby: { Play: 1 } } },
    ],
  },
  // ══════════ Q10: 性格 + 爱好 + 气质 ══════════
  {
    id: 10,
    text: '下雨天，不能出门。你在屋子里会做什么？',
    options: [
      { text: '💪 室内健身！俯卧撑、仰卧起坐，下雨也挡不住我',
        weights: { personality: { jock: 3 }, hobby: { Fitness: 4 }, subtype: { A: 2 } } },
      { text: '🍜 煮一锅热乎乎的汤，然后裹着毯子看电影',
        weights: { personality: { lazy: 3 }, hobby: { Play: 2 }, subtype: { B: 3 } } },
      { text: '📖 打开台灯，泡杯茶，翻开一本期待已久的书',
        weights: { personality: { normal: 3 }, hobby: { Education: 3 }, subtype: { B: 2 } } },
      { text: '🎨 创作时间！画画、写日记、或者设计新衣服',
        weights: { personality: { smug: 2, snooty: 1 }, hobby: { Fashion: 3 }, subtype: { B: 1 } } },
    ],
  },
  // ══════════ Q11: 风格 + 爱好 + 气质 ══════════
  {
    id: 11,
    text: '你要去参加 K.K. 的演唱会，你会怎么穿？',
    options: [
      { text: '👑 精心搭配一套华丽造型，今天的主角虽然是 K.K. 但我也不想输',
        weights: { style: { Gorgeous: 3, Elegant: 2 }, hobby: { Fashion: 3 }, subtype: { B: 2 }, personality: { snooty: 2 } } },
      { text: '😎 简单的牛仔外套 + T恤，帅气得毫不费力',
        weights: { style: { Cool: 3, Simple: 2 }, subtype: { A: 2 }, personality: { smug: 2 } } },
      { text: '🌸 可爱的连衣裙，跟着音乐蹦蹦跳跳最开心',
        weights: { style: { Cute: 3, Active: 2 }, hobby: { Music: 2 }, subtype: { A: 2 }, personality: { peppy: 2 } } },
      { text: '👕 平时穿什么就穿什么，舒服最重要',
        weights: { style: { Simple: 4 }, subtype: { B: 2 }, personality: { lazy: 1, cranky: 1 } } },
    ],
  },
  // ══════════ Q12: 爱好 + 性格 ══════════
  {
    id: 12,
    text: '岛上新开了一门兴趣课，你会选哪个？',
    options: [
      { text: '🌺 园艺栽培课 — 学习种花、养树、嫁接稀有花色',
        weights: { hobby: { Nature: 4 }, personality: { normal: 2 } } },
      { text: '🎸 音乐教室 — 学一门乐器，以后可以给岛民们表演',
        weights: { hobby: { Music: 4 }, personality: { smug: 2, peppy: 1 } } },
      { text: '🏋️ 体能训练营 — 和大家一起流汗一起变强',
        weights: { hobby: { Fitness: 4 }, personality: { jock: 2 } } },
      { text: '🕹️ 桌游俱乐部 — 就是玩游戏，开心最重要',
        weights: { hobby: { Play: 4 }, personality: { lazy: 2 } } },
    ],
  },
  // ══════════ Q13: 物种 + 性格 ══════════
  {
    id: 13,
    text: '如果你是一只在无人岛上生活的动物，你觉得自己更像哪种？',
    options: [
      { text: '🐶 忠诚友善，总是摇着尾巴等大家回来',
        weights: { species: { Dog: 4, Pig: 2, Sheep: 1 }, personality: { normal: 2, sisterly: 1 } } },
      { text: '🐱 独立自在，想来就来想走就走，但心里在乎每一个人',
        weights: { species: { Cat: 4, Tiger: 2, Lion: 1 }, personality: { snooty: 2, cranky: 1 } } },
      { text: '🐿️ 灵活机敏，忙忙碌碌地收集各种好东西',
        weights: { species: { Squirrel: 4, Hamster: 3, Mouse: 2 }, personality: { peppy: 2 } } },
      { text: '🐻 外表强壮内心温柔，是大家可靠的守护者',
        weights: { species: { Bear: 4, Gorilla: 2, Elephant: 2, Hippo: 1, Rhinoceros: 1, Kangaroo: 1 }, personality: { sisterly: 2, cranky: 1 } } },
    ],
  },
  // ══════════ Q14: 性格 ══════════
  {
    id: 14,
    text: '朋友借了你的东西好久没还，你会怎么做？',
    options: [
      { text: '💪 "喂！该还了吧！" — 直接开口，不拐弯抹角',
        weights: { personality: { jock: 3 } } },
      { text: '😴 "嗯？借过什么来着？" — 完全忘记了',
        weights: { personality: { lazy: 3 } } },
      { text: '😤 嘴上说"算了算了"，但其实在心里记了很久',
        weights: { personality: { cranky: 3 } } },
      { text: '😊 不太在意，相信对方一定有原因，慢慢等就好',
        weights: { personality: { normal: 3 } } },
    ],
  },
  // ══════════ Q15: 物种 + 风格 + 色彩 ══════════
  {
    id: 15,
    text: '如果你能获得一种动物的特殊能力，你希望是什么？',
    options: [
      { text: '🦅 鹰的视野 — 俯瞰全局，任何细节都逃不过',
        weights: { species: { Eagle: 5, Bird: 3, Deer: 1 }, style: { Cool: 2 }, color: { Blue: 2 } } },
      { text: '🐆 猎豹的速度 — 来去如风，永远快人一步',
        weights: { species: { Tiger: 4, Lion: 2, Wolf: 2 }, style: { Active: 3 }, color: { Orange: 2 } } },
      { text: '🐙 章鱼的伪装 — 完美融入任何环境，深藏不露',
        weights: { species: { Octopus: 5, Frog: 2, Alligator: 2, Anteater: 1 }, style: { Cool: 2 }, color: { Purple: 2 } } },
      { text: '🐒 猴子的灵巧 — 总能找到最巧妙的解决方案',
        weights: { species: { Monkey: 4, Cat: 3, Squirrel: 2 }, style: { Elegant: 2 }, color: { Orange: 1, Brown: 1 } } },
    ],
  },
  // ══════════ Q16: 性格 + 爱好 + 色彩 ══════════
  {
    id: 16,
    text: '你最珍视的一段回忆是什么颜色的？',
    options: [
      { text: '🔵 蓝色 — 安静而深邃，像夏夜的星空和大海',
        weights: { color: { Blue: 4, Aqua: 3 }, personality: { normal: 2, cranky: 1 } } },
      { text: '🟡 金色 — 闪闪发光，像一场永远不会醒的美梦',
        weights: { color: { Yellow: 3, Orange: 2, Red: 1 }, personality: { peppy: 2, smug: 1 }, hobby: { Music: 1 } } },
      { text: '🟢 绿色 — 清新自然，像春天的第一片嫩芽',
        weights: { color: { Green: 4, Beige: 2 }, personality: { lazy: 1, normal: 1 }, hobby: { Nature: 2 } } },
      { text: '🌸 粉色 — 温柔甜美，像收到第一封情书的那天',
        weights: { color: { Pink: 4, Purple: 2, White: 1 }, personality: { peppy: 1, snooty: 1 }, hobby: { Fashion: 1 } } },
    ],
  },
  // ══════════ Q17: 爱好 + 风格 + 色彩 ══════════
  {
    id: 17,
    text: 'K.K. 要在岛上开演唱会了！你希望他今晚唱什么曲风的歌？',
    options: [
      { text: '🎸 摇滚！把吉他声开到最大，全场一起甩头',
        weights: { hobby: { Music: 3 }, style: { Cool: 2, Active: 2 }, color: { Red: 2, Black: 1 } } },
      { text: '🎵 治愈民谣，轻轻柔柔，像在篝火旁听老朋友讲故事',
        weights: { hobby: { Nature: 2, Music: 2 }, style: { Simple: 3 }, color: { Green: 2, Brown: 2 } } },
      { text: '💃 节奏舞曲，管他什么歌词，跟着扭就对了',
        weights: { hobby: { Play: 2, Music: 2 }, style: { Cute: 2, Active: 2 }, color: { Pink: 2, Colorful: 2 } } },
      { text: '🎷 慵懒爵士，一杯咖啡一首歌，惬意得刚好',
        weights: { hobby: { Music: 2, Education: 1 }, style: { Elegant: 3 }, color: { Brown: 2, Beige: 1, Gray: 1 } } },
    ],
  },
  // ══════════ Q18: 性格 ══════════
  {
    id: 18,
    text: '如果要你给自己写一句墓志铭……换成岛志铭吧！你想写什么？',
    options: [
      { text: '🌟 "这里住着一个让整座岛都闪闪发光的人"',
        weights: { personality: { peppy: 4 } } },
      { text: '🎩 "他优雅地来，优雅地走，留下一岛的风度"',
        weights: { personality: { smug: 4 } } },
      { text: '🛡️ "别哭了，我就在天上看着你们呢——都给我好好的"',
        weights: { personality: { sisterly: 4 } } },
      { text: '😤 "终于可以安安静静躺着了…别来烦我"',
        weights: { personality: { cranky: 4 } } },
    ],
  },
  // ══════════ Q19: 风格 + 色彩 + 物种 ══════════
  {
    id: 19,
    text: '你梦想中的家，建在什么样的地方？',
    options: [
      { text: '🏔️ 悬崖边的独栋别墅，俯瞰整片大海',
        weights: { style: { Cool: 3, Elegant: 2 }, color: { Blue: 2, White: 2 }, species: { Eagle: 2, Wolf: 2 } } },
      { text: '🌸 花田中央的童话小屋，四季都有不同颜色',
        weights: { style: { Cute: 3, Gorgeous: 2 }, color: { Pink: 2, Colorful: 2 }, species: { Rabbit: 2, Deer: 2 } } },
      { text: '🌲 密林深处的木屋，推开窗就是鸟鸣和树影',
        weights: { style: { Simple: 3, Elegant: 1 }, color: { Green: 3, Brown: 2 }, species: { Bear: 2, Squirrel: 2, Bird: 2, Deer: 1 } } },
      { text: '🏖️ 海滩上的玻璃房，阳光洒满每一个角落',
        weights: { style: { Simple: 2, Active: 2 }, color: { Aqua: 2, White: 2, Yellow: 1 }, species: { Penguin: 2, Octopus: 2 } } },
    ],
  },
  // ══════════ Q20: 物种 ══════════
  {
    id: 20,
    text: '如果可以选一种动物做邻居，你最想和谁住隔壁？',
    options: [
      { text: '🐱🐶 猫猫狗狗 — 毛茸茸的治愈系，每天都要蹭蹭',
        weights: { species: { Cat: 5, Dog: 5, Squirrel: 2, Hamster: 2 } } },
      { text: '🐰🐿️ 小巧可爱型 — 兔子、松鼠、小熊，看着就让人心软',
        weights: { species: { Rabbit: 5, 'Bear cub': 5, Hamster: 3, Squirrel: 3, Mouse: 1 } } },
      { text: '🦌🐺 优雅神秘型 — 鹿、狼、鹰，气质这块拿捏得死死的',
        weights: { species: { Deer: 5, Wolf: 5, Eagle: 3, Tiger: 2, Lion: 2, Horse: 2 } } },
      { text: '🐸🐙 个性独特型 — 不主流但有个性，越特别越有趣',
        weights: { species: { Octopus: 5, Frog: 5, Penguin: 2, Duck: 2, Alligator: 2, Anteater: 2, Ostrich: 2, Goat: 2, Koala: 2, Bull: 1, Chicken: 1, Cow: 1 } } },
    ],
  },
];

/** 确认覆盖了所有取值 */
export function getCoverageReport() {
  const cov: Record<string, Set<string>> = {
    personality: new Set(), hobby: new Set(), style: new Set(),
    color: new Set(), subtype: new Set(), species: new Set(),
  };
  for (const q of QUESTIONS) {
    for (const o of q.options) {
      for (const [dim, vals] of Object.entries(o.weights)) {
        for (const k of Object.keys(vals || {})) {
          cov[dim].add(k);
        }
      }
    }
  }
  const result: Record<string, { covered: number; missing: string[] }> = {};
  const allValues: Record<string, string[]> = {
    personality: ['lazy','jock','cranky','smug','peppy','normal','snooty','sisterly'],
    hobby: ['Education','Fashion','Fitness','Music','Nature','Play'],
    style: ['Active','Cool','Cute','Elegant','Gorgeous','Simple'],
    color: ['Aqua','Beige','Black','Blue','Brown','Colorful','Gray','Green','Orange','Pink','Purple','Red','White','Yellow'],
    subtype: ['A','B'],
    species: [],
  };
  for (const [dim, all] of Object.entries(allValues)) {
    const covered = cov[dim]?.size || 0;
    const missing = all.filter(v => !cov[dim]?.has(v));
    result[dim] = { covered, missing };
  }
  return result;
}
