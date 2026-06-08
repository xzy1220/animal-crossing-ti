import { useEffect, useState } from 'react';
import { Loading } from 'animal-island-ui';
import { useQuiz } from './hooks/useQuiz';
import WelcomeScreen from './screens/WelcomeScreen';
import QuizScreen from './screens/QuizScreen';
import ResultScreen from './screens/ResultScreen';
import ParticleBg from './components/ParticleBg';
import BGMPlayer from './components/BGMPlayer';
import NIcon from './components/NIcon';
import Footer from './components/Footer';

export default function App() {
  const quiz = useQuiz();
  const { state } = quiz;
  const [loadingActive, setLoadingActive] = useState(false);
  const [loadingFor, setLoadingFor] = useState<'quiz' | 'result' | null>(null);

  // 键盘快捷键
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (state.screen === 'welcome' && e.key === 'Enter') {
        e.preventDefault();
        setLoadingFor('quiz'); setLoadingActive(true);
        quiz.startQuiz();
      }
      if (state.screen === 'quiz') {
        if (['1', '2', '3', '4'].includes(e.key)) {
          e.preventDefault(); quiz.selectOption(parseInt(e.key) - 1);
        }
        if (e.key === 'Enter' && state.selectedOption >= 0) {
          e.preventDefault();
          const isLast = state.currentQuestion >= quiz.totalQuestions - 1;
          if (isLast) {
            setLoadingFor('result'); setLoadingActive(true);
          }
          quiz.nextQuestion();
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [state]);

  // 自动关闭 Loading
  useEffect(() => {
    if (loadingActive && loadingFor === 'quiz' && state.screen === 'quiz') {
      const t = setTimeout(() => setLoadingActive(false), 600);
      return () => clearTimeout(t);
    }
    if (loadingActive && loadingFor === 'result' && state.screen === 'result') {
      const t = setTimeout(() => setLoadingActive(false), 600);
      return () => clearTimeout(t);
    }
  }, [loadingActive, loadingFor, state.screen]);

  const showPage = state.screen !== 'welcome';

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <ParticleBg />

      {showPage && (
        <div className="ac-page-header"><span style={{display:'inline-flex',alignItems:'center',gap:6}}><NIcon name="miles" size={18} /> Animal Crossing Ti</span></div>
      )}

      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* 欢迎页 */}
        {state.screen === 'welcome' && !loadingActive && <WelcomeScreen onStart={() => {
          setLoadingFor('quiz'); setLoadingActive(true); quiz.startQuiz();
        }} />}

        {/* 答题页 */}
        {state.screen === 'quiz' && (
          <QuizScreen
            question={quiz.currentQ}
            currentIndex={state.currentQuestion}
            total={quiz.totalQuestions}
            selectedOption={state.selectedOption}
            onSelectOption={quiz.selectOption}
            onNext={quiz.nextQuestion}
          />
        )}

        {/* 结果页 */}
        {state.screen === 'result' && state.matchResult && (
          <ResultScreen
            villager={state.matchResult.matches[0].villager}
            matchPercent={state.matchResult.matches[0].percent}
            matchMode={state.matchMode}
            personality={state.matchResult.personality}
            neighbors={state.matchResult.matches.slice(1, 4).map(m => ({ villager: m.villager, percent: m.percent }))}
            hasTwins={state.matchResult.hasTwins}
            twinPair={state.matchResult.twinPair}
            onSwitchMode={quiz.switchMode}
            onRestart={quiz.resetQuiz}
          />
        )}
      </div>

      {/* Loading 覆盖层 — 漂浮小岛 + 圆形扩散动画 */}
      <Loading
        active={loadingActive}
        style={{ position: 'fixed', inset: 0, zIndex: 200 }}
      />

      <Footer type={state.screen === 'quiz' ? 'sea' : 'tree'} />
      <BGMPlayer />
    </div>
  );
}
