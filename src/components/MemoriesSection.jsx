import { Camera, HeartHandshake } from 'lucide-react';

const MEMORY_CARDS = [
  { title: 'Travel Moments', tag: 'ROAD_TRIPS', desc: 'Spontaneous mountain plans, sunrise viewpoints, and endless playlists.' },
  { title: 'Concert Memories', tag: 'LIVE_NIGHTS', desc: 'Screaming lyrics with the squad at Seedhe Maut & Navjot Ahuja.' },
  { title: 'Random Adventures', tag: 'LATE_NIGHTS', desc: 'Midnight food runs, campus walks, and laughing over nothing.' },
  { title: 'Friendship Frames', tag: 'SQUAD_GOALS', desc: 'Editable photo placeholder — add your favourite group memories here.' },
];

export default function MemoriesSection() {
  return (
    <section id="memories" className="section-container">
      <div className="section-header">
        <div className="section-tag">10 // FRIENDS &amp; MEMORIES</div>
        <h2 className="section-title">
          GOOD PEOPLE. <span className="gradient-text">GREAT MEMORIES.</span>
        </h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.25rem' }}>
        {MEMORY_CARDS.map((card, i) => (
          <div
            key={card.title}
            className="glass-card"
            style={{
              padding: '1.4rem',
              transform: i % 2 === 0 ? 'rotate(-0.6deg)' : 'rotate(0.6deg)',
            }}
          >
            <div
              style={{
                height: '130px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, rgba(0,212,255,0.12), rgba(168,85,247,0.15))',
                border: '1px dashed rgba(0, 212, 255, 0.35)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem',
              }}
            >
              <Camera size={24} color="#00d4ff" style={{ marginBottom: '0.35rem' }} />
              <span className="font-mono" style={{ fontSize: '0.7rem', color: '#94a3b8' }}>
                PHOTO PLACEHOLDER
              </span>
            </div>
            <span className="font-mono" style={{ fontSize: '0.7rem', color: '#00ff88' }}>{card.tag}</span>
            <h3 className="font-display" style={{ fontSize: '1.08rem', margin: '0.25rem 0', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <HeartHandshake size={16} color="#a855f7" /> {card.title}
            </h3>
            <p style={{ fontSize: '0.88rem', color: '#cbd5e1' }}>{card.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
