import { useState } from 'react';
import { Film, Play } from 'lucide-react';
import { MOVIES_AND_SERIES } from '../data/portfolioData';

const CATEGORIES = ['All', 'Psychological Thrillers', 'Crime Thrillers', 'Mystery', 'Suspense', 'Indian Web Series'];

export default function MoviesSection() {
  const [filter, setFilter] = useState('All');

  const items = filter === 'All'
    ? MOVIES_AND_SERIES
    : MOVIES_AND_SERIES.filter((m) => m.category === filter);

  return (
    <section
      id="movies-zone"
      style={{
        background: 'linear-gradient(180deg, rgba(4,6,11,0.95), rgba(20, 6, 12, 0.9), rgba(4,6,11,0.98))',
        borderTop: '1px solid rgba(255, 59, 92, 0.16)',
        borderBottom: '1px solid rgba(255, 59, 92, 0.16)',
      }}
    >
      <div className="section-container">
        <div className="section-header">
          <div className="section-tag" style={{ color: '#ff3b5c', borderColor: 'rgba(255,59,92,0.4)', background: 'rgba(255,59,92,0.1)' }}>
            09 // MOVIES &amp; WEB SERIES
          </div>
          <h2 className="section-title">
            THRILLER <span style={{ color: '#ff3b5c' }}>STREAM</span>
          </h2>
          <p style={{ color: '#cbd5e1', marginTop: '0.5rem', fontSize: '1rem' }}>
            &ldquo;MY PERFECT NIGHT: A GOOD THRILLER, GOOD FOOD AND ZERO DISTURBANCE.&rdquo;
          </p>
        </div>

        {/* Category Filter */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '2rem' }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className="font-mono"
              style={{
                padding: '0.45rem 0.9rem',
                borderRadius: '999px',
                fontSize: '0.76rem',
                cursor: 'pointer',
                background: filter === cat ? '#ff3b5c' : 'rgba(255,255,255,0.05)',
                color: filter === cat ? '#fff' : '#cbd5e1',
                border: filter === cat ? '1px solid #ff3b5c' : '1px solid rgba(255,255,255,0.12)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.25rem' }}>
          {items.map((item) => (
            <div key={item.title} className="glass-card" style={{ padding: '1.4rem', borderColor: 'rgba(255,59,92,0.22)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
                <span className="font-mono" style={{ fontSize: '0.7rem', color: '#ff3b5c' }}>{item.type.toUpperCase()}</span>
                <Play size={16} color="#ff3b5c" />
              </div>
              <h3 className="font-display" style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Film size={16} color="#fda4af" /> {item.title}
              </h3>
              <div className="font-mono" style={{ fontSize: '0.74rem', color: '#94a3b8', marginBottom: '0.45rem' }}>
                {item.category}
              </div>
              <p style={{ fontSize: '0.88rem', color: '#cbd5e1' }}>{item.vibe}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
