import { Trophy, Flame, Target } from 'lucide-react';
import QuizEngine from './QuizEngine';
import { KOHLI_QUIZ_BANK } from '../data/portfolioData';

const MOMENTS = [
  { title: '183 vs Pakistan (2012)', tag: 'CHASE MASTER', desc: 'Iconic Asia Cup knock that announced his dominance.' },
  { title: '82* at MCG (2022)', tag: 'T20I CLASSIC', desc: 'Unbelievable pressure-soaking chase under Melbourne floodlights.' },
  { title: '50th ODI Century (2023)', tag: 'WORLD RECORD', desc: 'Surpassing Sachin Tendulkar in the World Cup semi-final.' },
  { title: '2024 T20 WC Final', tag: 'CHAMPION', desc: 'Player of the Match in India’s triumphant World Cup final.' },
];

export default function KohliZoneSection() {
  return (
    <section
      id="kohli-zone"
      style={{
        position: 'relative',
        background: 'radial-gradient(circle at top, rgba(251, 191, 36, 0.12), rgba(4, 6, 11, 0.98) 65%)',
        borderTop: '1px solid rgba(251, 191, 36, 0.2)',
        borderBottom: '1px solid rgba(251, 191, 36, 0.2)',
      }}
    >
      <div className="section-container">
        <div className="section-header">
          <div className="section-tag" style={{ color: '#fbbf24', borderColor: 'rgba(251, 191, 36, 0.4)', background: 'rgba(251, 191, 36, 0.1)' }}>
            05 // VIRAT KOHLI ZONE — THE KING&apos;S ARENA
          </div>
          <h2 className="section-title">
            KING <span style={{ color: '#fbbf24', textShadow: '0 0 20px rgba(251,191,36,0.45)' }}>KOHLI #18</span>
          </h2>
          <p style={{ color: '#fde68a', marginTop: '0.6rem', fontSize: '1.05rem', maxWidth: '700px' }}>
            &ldquo;Passion, consistency, aggression and the hunger to improve. Virat Kohli represents the mindset I admire.&rdquo;
          </p>
        </div>

        {/* Stadium Scoreboard Banner */}
        <div
          className="glass-card"
          style={{
            padding: '1.75rem',
            marginBottom: '2rem',
            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9), rgba(30, 58, 138, 0.35))',
            borderColor: 'rgba(251, 191, 36, 0.35)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.25rem',
            alignItems: 'center',
          }}
        >
          <div>
            <div className="font-mono" style={{ fontSize: '0.75rem', color: '#fbbf24', letterSpacing: '0.15em' }}>
              INDIAN CRICKET // JERSEY #18
            </div>
            <div className="font-display" style={{ fontSize: '2rem', fontWeight: 900, marginTop: '0.25rem' }}>
              THE CHASE MASTER
            </div>
            <p style={{ color: '#cbd5e1', fontSize: '0.9rem', marginTop: '0.4rem' }}>
              Floodlights on, stadium roaring, target locked. Every innings is a lesson in resilience.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', textAlign: 'center' }}>
            <div style={{ padding: '0.85rem', borderRadius: '12px', background: 'rgba(251,191,36,0.1)', border: '1px solid rgba(251,191,36,0.3)' }}>
              <Trophy size={20} color="#fbbf24" style={{ margin: '0 auto 0.3rem' }} />
              <div className="font-display" style={{ fontSize: '1.2rem', fontWeight: 800 }}>#18</div>
              <div className="font-mono" style={{ fontSize: '0.68rem', color: '#cbd5e1' }}>ICONIC</div>
            </div>
            <div style={{ padding: '0.85rem', borderRadius: '12px', background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.3)' }}>
              <Flame size={20} color="#00d4ff" style={{ margin: '0 auto 0.3rem' }} />
              <div className="font-display" style={{ fontSize: '1.2rem', fontWeight: 800 }}>50+</div>
              <div className="font-mono" style={{ fontSize: '0.68rem', color: '#cbd5e1' }}>ODI 100s</div>
            </div>
            <div style={{ padding: '0.85rem', borderRadius: '12px', background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.3)' }}>
              <Target size={20} color="#00ff88" style={{ margin: '0 auto 0.3rem' }} />
              <div className="font-display" style={{ fontSize: '1.2rem', fontWeight: 800 }}>973</div>
              <div className="font-mono" style={{ fontSize: '0.68rem', color: '#cbd5e1' }}>IPL 2016</div>
            </div>
          </div>
        </div>

        {/* Iconic Moments */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: '1rem',
            marginBottom: '2.5rem',
          }}
        >
          {MOMENTS.map((m) => (
            <div key={m.title} className="glass-card" style={{ padding: '1.25rem', borderColor: 'rgba(251, 191, 36, 0.25)' }}>
              <span className="font-mono" style={{ fontSize: '0.68rem', color: '#fbbf24' }}>{m.tag}</span>
              <h4 className="font-display" style={{ fontSize: '1rem', margin: '0.35rem 0' }}>{m.title}</h4>
              <p style={{ fontSize: '0.85rem', color: '#cbd5e1' }}>{m.desc}</p>
            </div>
          ))}
        </div>

        {/* Interactive Quiz */}
        <QuizEngine
          title="HOW WELL DO YOU KNOW KING KOHLI?"
          bank={KOHLI_QUIZ_BANK}
          accentColor="#fbbf24"
          count={10}
        />
      </div>
    </section>
  );
}
