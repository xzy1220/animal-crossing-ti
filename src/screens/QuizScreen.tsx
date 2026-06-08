import type { Question } from '../data/questions';

interface QuizScreenProps {
  question: Question;
  currentIndex: number;
  total: number;
  selectedOption: number;
  onSelectOption: (idx: number) => void;
  onNext: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'];

export default function QuizScreen({
  question, currentIndex, total, selectedOption, onSelectOption, onNext,
}: QuizScreenProps) {
  const pct = Math.round((currentIndex / total) * 100);
  const isLast = currentIndex >= total - 1;

  return (
    <div className="ac-screen anim-fade-in">
      <div className="ac-card ac-card-organic" style={{ maxWidth: 520, width: '100%', padding: '24px 22px' }}>

        <div className="ac-progress-wrap">
          <div className="ac-progress-label">
            <span>🌱 第 {currentIndex + 1} / {total} 题</span>
            <span>{pct}%</span>
          </div>
          <div className="ac-progress-track">
            <div className="ac-progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <span className="ac-badge ac-badge-teal" style={{ marginBottom: 14, display: 'inline-block' }}>
          Q{currentIndex + 1}
        </span>

        <h2 style={{ fontSize: '1.12rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1.7, marginBottom: 22 }}>
          {question.text}
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {question.options.map((opt, i) => (
            <button
              key={i}
              className={`ac-option${selectedOption === i ? ' ac-option-sel' : ''}`}
              onClick={() => onSelectOption(i)}
            >
              <span className="ac-option-letter">{LETTERS[i]}</span>
              <span style={{ color: 'var(--text)', fontWeight: selectedOption === i ? 600 : 400 }}>
                {opt.text}
              </span>
            </button>
          ))}
        </div>

        <button className="ac-btn ac-btn-primary ac-btn-block" disabled={selectedOption < 0}
          onClick={onNext} style={{ marginTop: 22, fontSize: '1rem' }}>
          {isLast ? '揭晓你的岛民伙伴！' : '继续 →'}
        </button>
      </div>
    </div>
  );
}
