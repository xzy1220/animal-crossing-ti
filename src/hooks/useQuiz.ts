import { useState, useCallback, useMemo } from 'react';
import { QUESTIONS } from '../data/questions';
import { accumulateWeights, findBestMatch } from '../utils/scoring';
import type { VillagerMatch } from '../utils/scoring';

export type QuizScreen = 'welcome' | 'quiz' | 'result';
export type MatchMode = 1 | 2;

export interface QuizState {
  screen: QuizScreen;
  currentQuestion: number;
  answers: number[];
  selectedOption: number;
  matchMode: MatchMode;
  matchResult: {
    personality: string;
    matches: VillagerMatch[];
    twinPair?: VillagerMatch[];
    hasTwins: boolean;
  } | null;
}

export function useQuiz() {
  const [state, setState] = useState<QuizState>({
    screen: 'welcome', currentQuestion: 0, answers: [], selectedOption: -1,
    matchMode: 1, matchResult: null,
  });

  const totalQuestions = QUESTIONS.length;
  const currentQ = QUESTIONS[state.currentQuestion];
  const progressPercent = useMemo(() => Math.round((state.currentQuestion / totalQuestions) * 100), [state.currentQuestion]);

  const selectOption = useCallback((idx: number) => {
    setState(prev => ({ ...prev, selectedOption: idx }));
  }, []);

  const nextQuestion = useCallback(() => {
    setState(prev => {
      if (prev.selectedOption < 0) return prev;
      const newAnswers = [...prev.answers, prev.selectedOption];
      if (prev.currentQuestion < totalQuestions - 1) {
        return { ...prev, answers: newAnswers, currentQuestion: prev.currentQuestion + 1, selectedOption: -1 };
      }
      // 全部答完 → 计算匹配
      const weights = accumulateWeights(QUESTIONS, newAnswers);
      // 先计算性格分数确定"主要性格"
      const pScores: Record<string, number> = {};
      for (const w of weights) {
        if (w.personality) {
          for (const [k, v] of Object.entries(w.personality)) {
            pScores[k] = (pScores[k] || 0) + (v || 0);
          }
        }
      }
      let topPers = 'normal', topPs = -1;
      for (const [k, v] of Object.entries(pScores)) {
        if (v > topPs) { topPs = v; topPers = k; }
      }
      const result = findBestMatch(weights, 1, topPers);
      return { ...prev, answers: newAnswers, matchResult: { personality: topPers, matches: result.allMatches, twinPair: result.twinPair, hasTwins: result.hasTwins }, screen: 'result' };
    });
  }, [totalQuestions]);

  /** 切换匹配模式 */
  const switchMode = useCallback((mode: MatchMode) => {
    setState(prev => {
      if (!prev.matchResult) return prev;
      const weights = accumulateWeights(QUESTIONS, prev.answers);
      const result = findBestMatch(weights, mode, mode === 1 ? prev.matchResult.personality : undefined);
      return { ...prev, matchMode: mode, matchResult: { personality: prev.matchResult.personality, matches: result.allMatches, twinPair: result.twinPair, hasTwins: result.hasTwins } };
    });
  }, []);

  const startQuiz = useCallback(() => {
    setState(prev => ({ ...prev, screen: 'quiz', currentQuestion: 0, answers: [], selectedOption: -1, matchResult: null, matchMode: 1 }));
  }, []);

  const resetQuiz = useCallback(() => {
    setState({ screen: 'welcome', currentQuestion: 0, answers: [], selectedOption: -1, matchMode: 1, matchResult: null });
  }, []);

  return { state, totalQuestions, currentQ, progressPercent, selectOption, nextQuestion, switchMode, startQuiz, resetQuiz };
}
