/**
 * 六维加权评分 + 双模式匹配 + 双胞胎处理
 */
import type { Villager } from '../data/villagers';
import { VILLAGERS } from '../data/villagers';
import type { DimensionWeights, Question } from '../data/questions';

/** 累加 20 道题的偏好权重 */
export function accumulateWeights(
  questions: Question[],
  answers: number[]
): DimensionWeights[] {
  return answers.map((optIdx, qIdx) => {
    if (optIdx < 0 || qIdx >= questions.length) return {};
    return questions[qIdx].options[optIdx]?.weights || {};
  });
}

/** 对单只岛民计算六维总分 */
export function scoreVillager(v: Villager, weights: DimensionWeights[]): number {
  let score = 0;
  for (const w of weights) {
    if (w.personality) score += w.personality[v.personality] || 0;
    if (w.hobby)       score += w.hobby[v.hobby] || 0;
    if (w.style)       { score += w.style[v.styles[0]] || 0; score += w.style[v.styles[1]] || 0; }
    if (w.color)       { score += w.color[v.colors[0]] || 0; score += w.color[v.colors[1]] || 0; }
    if (w.subtype)     score += w.subtype[v.subtype] || 0;
    if (w.species)     score += w.species[v.species] || 0;
  }
  return score;
}

export interface VillagerMatch {
  villager: Villager;
  score: number;
  percent: number;
}

/** 统一匹配：mode=1 同性格 / mode=2 全量 */
export function findBestMatch(
  weights: DimensionWeights[],
  mode: 1 | 2,
  personality?: string
): { top: VillagerMatch; allMatches: VillagerMatch[]; hasTwins: boolean; twinPair?: VillagerMatch[] } {
  const candidates = mode === 1 && personality
    ? VILLAGERS.filter(v => v.personality === personality)
    : VILLAGERS;

  // 用 413 只岛民的实际最高分做分母，保证百分比在真实区间
  const allScores = VILLAGERS.map(v => scoreVillager(v, weights));
  const globalMax = Math.max(...allScores, 1);

  const matches: VillagerMatch[] = candidates.map(v => ({
    villager: v,
    score: scoreVillager(v, weights),
    percent: 0,
  }));

  matches.sort((a, b) => b.score - a.score);
  if (matches.length === 0) {
    return { top: { villager: VILLAGERS[0], score: 0, percent: 50 }, allMatches: [], hasTwins: false };
  }

  for (const m of matches) {
    m.percent = Math.round((m.score / globalMax) * 1000) / 10;
  }

  // 双胞胎检测：Top 1 和 Top 2 是否六维完全相同
  const hasTwins = matches.length >= 2 && matches[0].score === matches[1].score;
  const twinPair = hasTwins ? matches.filter(m => m.score === matches[0].score) : undefined;

  return { top: matches[0], allMatches: matches, hasTwins, twinPair };
}

/** 匹配度等级 */
export function getMatchTier(percent: number): string {
  if (percent >= 85) return '传说级契合 🌟';
  if (percent >= 65) return '灵魂共鸣 💫';
  if (percent >= 50) return '同岛感应 🏝️';
  if (percent >= 35) return '邻居问候 👋';
  return '萍水相逢 🍃';
}
