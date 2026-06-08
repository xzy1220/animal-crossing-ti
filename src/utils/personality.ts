/**
 * 动森 8 种性格类型定义
 */

export type Personality =
  | 'lazy'     // 悠闲
  | 'jock'     // 运动
  | 'cranky'   // 暴躁
  | 'smug'     // 自恋
  | 'peppy'    // 元气
  | 'normal'   // 普通
  | 'snooty'   // 成熟
  | 'sisterly'; // 大姐姐

export interface PersonalityInfo {
  key: Personality;
  nameZh: string;
  nameEn: string;
  gender: 'male' | 'female';
  emoji: string;
  description: string;
  traits: string[];
  color: string;
}

export const PERSONALITIES: Record<Personality, PersonalityInfo> = {
  lazy: {
    key: 'lazy',
    nameZh: '悠闲',
    nameEn: 'Lazy',
    gender: 'male',
    emoji: '😴',
    description: '爱吃、爱睡、随性自在，享受慢悠悠的岛生活。对美食有独特的直觉，活得天真烂漫。',
    traits: ['爱吃', '随性', '天真', '慢节奏', '乐天'],
    color: '#9bcc7a',
  },
  jock: {
    key: 'jock',
    nameZh: '运动',
    nameEn: 'Jock',
    gender: 'male',
    emoji: '💪',
    description: '热爱健身与运动，浑身充满能量！每天都要跑步、练肌肉，是岛上最有活力的一群。',
    traits: ['健身狂', '精力旺盛', '竞争心强', '直率', '热血'],
    color: '#f27d5c',
  },
  cranky: {
    key: 'cranky',
    nameZh: '暴躁',
    nameEn: 'Cranky',
    gender: 'male',
    emoji: '😤',
    description: '外表看起来凶巴巴，说话也不客气，但内心其实非常温柔，特别重情义。像个老派大叔。',
    traits: ['外表凶', '内心温柔', '老派', '重情义', '怀旧'],
    color: '#7b8fa1',
  },
  smug: {
    key: 'smug',
    nameZh: '自恋',
    nameEn: 'Smug',
    gender: 'male',
    emoji: '🎩',
    description: '优雅又绅士，对自己充满自信。热爱艺术与文化，说起话来温文尔雅，是岛上的绅士代表。',
    traits: ['优雅', '绅士', '自信', '爱艺术', '温文尔雅'],
    color: '#c4a27c',
  },
  peppy: {
    key: 'peppy',
    nameZh: '元气',
    nameEn: 'Peppy',
    gender: 'female',
    emoji: '⭐',
    description: '超级活泼可爱的开心果！梦想成为偶像明星，话多得停不下来，永远充满正能量。',
    traits: ['活泼', '追星', '话多', '乐观', '可爱'],
    color: '#f7b5d0',
  },
  normal: {
    key: 'normal',
    nameZh: '普通',
    nameEn: 'Normal',
    gender: 'female',
    emoji: '📚',
    description: '温柔善良、善解人意。喜欢安静地读书、烹饪和园艺，是岛上最温暖治愈的存在。',
    traits: ['温柔', '善良', '爱读书', '善解人意', '治愈'],
    color: '#a8d8b9',
  },
  snooty: {
    key: 'snooty',
    nameZh: '成熟',
    nameEn: 'Snooty',
    gender: 'female',
    emoji: '💅',
    description: '时尚高雅，品位出众。有时候说话毒舌，但熟悉之后会发现她其实很会照顾人。',
    traits: ['时尚', '高雅', '毒舌', '会照顾人', '品位出众'],
    color: '#d4a8d4',
  },
  sisterly: {
    key: 'sisterly',
    nameZh: '大姐姐',
    nameEn: 'Sisterly',
    gender: 'female',
    emoji: '🛡️',
    description: '直率爽朗、保护欲强。像邻家大姐姐一样可靠，说话做事都不拐弯抹角，值得信赖。',
    traits: ['直率', '保护欲强', '爽朗', '可靠', '假小子'],
    color: '#f2c87d',
  },
};

/** 获取性格信息 */
export function getPersonalityInfo(key: Personality): PersonalityInfo {
  return PERSONALITIES[key];
}

/** 获取所有性格类型列表 */
export function getAllPersonalities(): PersonalityInfo[] {
  return Object.values(PERSONALITIES);
}
