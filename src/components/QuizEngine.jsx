import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Timer, RotateCcw, CheckCircle2, XCircle, Play, Award } from 'lucide-react';

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function QuizEngine({ title, bank, accentColor = '#fbbf24', count = 10 }) {
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [timeLeft, setTimeLeft] = useState(15);
  const [finished, setFinished] = useState(false);

  const startQuiz = useCallback(() => {
    const picked = shuffleArray(bank)
      .slice(0, Math.min(count, bank.length))
      .map((item) => ({
        ...item,
        options: shuffleArray(item.options),
      }));
    setQuestions(picked);
    setCurrentIdx(0);
    setScore(0);
    setSelected(null);
    setTimeLeft(15);
    setFinished(false);
    setStarted(true);
  }, [bank, count]);

  useEffect(() => {
    if (!started || finished || selected !== null) return;
    if (timeLeft <= 0) {
      setSelected('__TIMEOUT__');
      return;
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [started, finished, selected, timeLeft]);

  const handleSelect = (option) => {
    if (selected !== null) return;
    setSelected(option);
    if (option === questions[currentIdx].answer) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrentIdx((i) => i + 1);
      setSelected(null);
      setTimeLeft(15);
    }
  };

  if (!started) {
    return (
      <div className="glass-card" style={{ padding: '2rem', textAlign: 'center', borderColor: `${accentColor}44` }}>
        <Award size={36} color={accentColor} style={{ margin: '0 auto 0.75rem' }} />
        <h3 className="font-display" style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '0.5rem' }}>
          {title}
        </h3>
        <p style={{ color: '#cbd5e1', fontSize: '0.92rem', marginBottom: '1.5rem' }}>
          10 randomized questions • 15s timer per question • Shuffled options every round
        </p>
        <button
          onClick={startQuiz}
          className="btn-neon"
          style={{
            background: accentColor,
            color: '#04060b',
            boxShadow: `0 0 24px ${accentColor}55`,
          }}
        >
          <Play size={16} /> START QUIZ
        </button>
      </div>
    );
  }

  if (finished) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card"
        style={{ padding: '2rem', textAlign: 'center', borderColor: `${accentColor}55` }}
      >
        <div className="font-mono" style={{ fontSize: '0.8rem', color: accentColor, marginBottom: '0.4rem' }}>
          FINAL SCOREBOARD
        </div>
        <div className="font-display" style={{ fontSize: '2.6rem', fontWeight: 900, color: accentColor }}>
          {score} / {questions.length}
        </div>
        <p style={{ color: '#cbd5e1', margin: '0.75rem 0 1.5rem' }}>
          {score >= 8
            ? 'Absolute Legend! You know your stuff.'
            : score >= 5
            ? 'Solid performance! Ready for another round?'
            : 'Nice try! Hit Play Again to beat your score.'}
        </p>
        <button
          onClick={startQuiz}
          className="btn-neon"
          style={{ background: accentColor, color: '#04060b' }}
        >
          <RotateCcw size={16} /> PLAY AGAIN
        </button>
      </motion.div>
    );
  }

  const currentQ = questions[currentIdx];

  return (
    <div className="glass-card" style={{ padding: '1.75rem', borderColor: `${accentColor}44` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <span className="font-mono" style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
          QUESTION {currentIdx + 1} / {questions.length}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span className="font-mono" style={{ fontSize: '0.82rem', color: '#00ff88' }}>
            SCORE: {score}
          </span>
          <span
            className="font-mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              fontSize: '0.82rem',
              color: timeLeft <= 5 ? '#ff3b5c' : accentColor,
            }}
          >
            <Timer size={14} /> {timeLeft}s
          </span>
        </div>
      </div>

      <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.25rem', color: '#f8fafc' }}>
        {currentQ.q}
      </h4>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
        {currentQ.options.map((opt) => {
          const isCorrect = opt === currentQ.answer;
          const isChosen = opt === selected;
          let bg = 'rgba(255,255,255,0.04)';
          let border = 'rgba(255,255,255,0.12)';

          if (selected !== null) {
            if (isCorrect) {
              bg = 'rgba(0, 255, 136, 0.16)';
              border = '#00ff88';
            } else if (isChosen) {
              bg = 'rgba(255, 59, 92, 0.18)';
              border = '#ff3b5c';
            }
          }

          return (
            <button
              key={opt}
              onClick={() => handleSelect(opt)}
              disabled={selected !== null}
              style={{
                textAlign: 'left',
                padding: '0.85rem 1rem',
                borderRadius: '10px',
                background: bg,
                border: `1px solid ${border}`,
                color: '#f1f5f9',
                cursor: selected !== null ? 'default' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
                fontSize: '0.92rem',
                transition: 'all 0.2s',
              }}
            >
              <span>{opt}</span>
              {selected !== null && isCorrect && <CheckCircle2 size={16} color="#00ff88" />}
              {selected !== null && isChosen && !isCorrect && <XCircle size={16} color="#ff3b5c" />}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div style={{ marginTop: '1.25rem', display: 'flex', justifyContent: 'flex-end' }}>
          <button
            onClick={handleNext}
            className="btn-neon"
            style={{ background: accentColor, color: '#04060b', padding: '0.65rem 1.25rem', fontSize: '0.78rem' }}
          >
            {currentIdx + 1 >= questions.length ? 'VIEW SCOREBOARD' : 'NEXT QUESTION →'}
          </button>
        </div>
      )}
    </div>
  );
}
