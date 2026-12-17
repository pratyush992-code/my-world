import { useState } from 'react';
import { Github, Instagram, Sparkles, Gamepad2, ChevronUp, ChevronDown } from 'lucide-react';
import { PERSONAL_INFO, RANDOM_QUOTES } from '../data/portfolioData';

export default function FloatingHud() {
  const [expanded, setExpanded] = useState(false);
  const [quote, setQuote] = useState(RANDOM_QUOTES[0]);

  const handleSurprise = () => {
    const next = RANDOM_QUOTES[Math.floor(Math.random() * RANDOM_QUOTES.length)];
    setQuote(next);
  };

  return (
    <>
      {/* Floating Social Media Panel */}
      <div
        style={{
          position: 'fixed',
          left: '1rem',
          bottom: '1rem',
          zIndex: 45,
          display: 'flex',
          flexDirection: 'column',
          gap: '0.6rem',
        }}
      >
        <a
          href={PERSONAL_INFO.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="glass-card"
          style={{
            width: '44px',
            height: '44px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#f8fafc',
            borderRadius: '12px',
          }}
        >
          <Github size={20} />
        </a>
        <a
          href={PERSONAL_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="glass-card"
          style={{
            width: '44px',
            height: '44px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fb7185',
            borderRadius: '12px',
          }}
        >
          <Instagram size={20} />
        </a>
      </div>

      {/* Floating BGMI-Style Mini Status Panel */}
      <div
        className="glass-card"
        style={{
          position: 'fixed',
          right: '1rem',
          bottom: '1rem',
          zIndex: 45,
          width: expanded ? '280px' : '215px',
          padding: '0.75rem 0.9rem',
          borderColor: 'rgba(0, 255, 136, 0.35)',
        }}
      >
        <div
          onClick={() => setExpanded(!expanded)}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Gamepad2 size={16} color="#00ff88" />
            <span className="font-display" style={{ fontSize: '0.78rem', fontWeight: 800, color: '#00ff88' }}>
              PLAYER: PIYUSH
            </span>
          </div>
          {expanded ? <ChevronDown size={15} color="#94a3b8" /> : <ChevronUp size={15} color="#94a3b8" />}
        </div>

        <div style={{ marginTop: '0.45rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: '#cbd5e1' }} className="font-mono">
            <span>LVL 20 • TECH EXPLORER</span>
            <span>XP 82%</span>
          </div>
          <div style={{ height: '5px', background: 'rgba(255,255,255,0.1)', borderRadius: '999px', marginTop: '0.25rem', overflow: 'hidden' }}>
            <div style={{ width: '82%', height: '100%', background: 'linear-gradient(90deg, #00ff88, #00d4ff)' }} />
          </div>
        </div>

        {expanded && (
          <div style={{ marginTop: '0.75rem', paddingTop: '0.65rem', borderTop: '1px solid rgba(255,255,255,0.1)', fontSize: '0.74rem' }}>
            <div className="font-mono" style={{ color: '#94a3b8', marginBottom: '0.25rem' }}>
              MAP: THE MOUNTAINS
            </div>
            <div className="font-mono" style={{ color: '#94a3b8', marginBottom: '0.6rem' }}>
              MISSION: LEARNING SOMETHING NEW
            </div>
            <p style={{ color: '#e2e8f0', fontSize: '0.76rem', fontStyle: 'italic', marginBottom: '0.6rem' }}>
              &ldquo;{quote}&rdquo;
            </p>
            <button
              onClick={handleSurprise}
              className="btn-neon btn-neon-primary"
              style={{ width: '100%', padding: '0.45rem', fontSize: '0.7rem' }}
            >
              <Sparkles size={13} /> SURPRISE ME
            </button>
          </div>
        )}
      </div>
    </>
  );
}
