import { Disc3, Mic2, Radio, Sparkles } from 'lucide-react';
import QuizEngine from './QuizEngine';
import { DHH_QUIZ_BANK } from '../data/portfolioData';

const CONCERTS = [
  {
    artist: 'SEEDHE MAUT CONCERT',
    subtitle: 'Encore ABJ & Calm — Live Underground Energy',
    note: 'Editable photo placeholder — add your Seedhe Maut concert photo here.',
    accent: '#fb7185',
  },
  {
    artist: 'NAVJOT AHUJA CONCERT',
    subtitle: 'Live Music & Unforgettable Night',
    note: 'Editable photo placeholder — add your Navjot Ahuja concert photo here.',
    accent: '#a855f7',
  },
];

export default function MusicZoneSection() {
  return (
    <section
      id="music-zone"
      style={{
        position: 'relative',
        background: 'radial-gradient(circle at bottom right, rgba(244, 63, 94, 0.14), rgba(4, 6, 11, 0.98) 65%)',
        borderBottom: '1px solid rgba(244, 63, 94, 0.2)',
      }}
    >
      <div className="section-container">
        <div className="section-header">
          <div className="section-tag" style={{ color: '#fb7185', borderColor: 'rgba(244, 63, 94, 0.45)', background: 'rgba(244, 63, 94, 0.1)' }}>
            06 // MUSIC ZONE — DHH CULTURE
          </div>
          <h2 className="section-title">
            DESI <span style={{ color: '#fb7185', textShadow: '0 0 20px rgba(244,63,94,0.45)' }}>HIP-HOP</span>
          </h2>
        </div>

        {/* Seedhe Maut Feature + Animated Equalizer */}
        <div
          className="glass-card"
          style={{
            padding: '2rem',
            marginBottom: '2rem',
            borderColor: 'rgba(244, 63, 94, 0.35)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem',
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem' }}>
              <Disc3 size={20} color="#fb7185" />
              <span className="font-mono" style={{ fontSize: '0.78rem', color: '#fb7185', letterSpacing: '0.12em' }}>
                FAVOURITE DUO // TBSM
              </span>
            </div>
            <h3 className="font-display" style={{ fontSize: '1.75rem', fontWeight: 900, marginBottom: '0.75rem' }}>
              SEEDHE MAUT
            </h3>
            <p style={{ color: '#e2e8f0', fontSize: '0.98rem' }}>
              SEEDHE MAUT is one of the most influential names in India&apos;s contemporary Desi Hip-Hop scene. The duo,
              consisting of Encore ABJ and Calm, is known for its distinctive sound, sharp lyricism, energetic delivery
              and powerful production.
            </p>
          </div>

          {/* Animated Sound Wave Visualizer */}
          <div
            style={{
              padding: '1.5rem',
              borderRadius: '14px',
              background: 'rgba(4, 6, 11, 0.75)',
              border: '1px solid rgba(244, 63, 94, 0.25)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', height: '72px' }}>
              {[0.4, 0.85, 0.6, 1, 0.5, 0.9, 0.35, 0.75, 0.95, 0.55, 0.8, 0.45].map((h, i) => (
                <div
                  key={i}
                  style={{
                    width: '8px',
                    height: `${h * 68}px`,
                    borderRadius: '4px',
                    background: 'linear-gradient(180deg, #fb7185, #a855f7)',
                    animation: `eqBar ${0.7 + (i % 4) * 0.2}s ease-in-out infinite`,
                    transformOrigin: 'bottom',
                  }}
                />
              ))}
            </div>
            <div className="font-mono" style={{ fontSize: '0.75rem', color: '#fda4af', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Radio size={14} /> NOW VIBING: DHH_UNDERGROUND.WAV
            </div>
          </div>
        </div>

        {/* Concert Memories */}
        <h3 className="font-display" style={{ fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Mic2 size={18} color="#fb7185" /> CONCERT MEMORIES
        </h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem',
            marginBottom: '2.5rem',
          }}
        >
          {CONCERTS.map((c) => (
            <div key={c.artist} className="glass-card" style={{ padding: '1.5rem', borderColor: `${c.accent}44` }}>
              <div
                style={{
                  height: '130px',
                  borderRadius: '10px',
                  background: `linear-gradient(135deg, ${c.accent}22, rgba(15,23,42,0.9))`,
                  border: `1px dashed ${c.accent}66`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1rem',
                  padding: '1rem',
                  textAlign: 'center',
                }}
              >
                <Sparkles size={22} color={c.accent} style={{ marginBottom: '0.4rem' }} />
                <span className="font-mono" style={{ fontSize: '0.72rem', color: '#cbd5e1' }}>
                  {c.note}
                </span>
              </div>
              <h4 className="font-display" style={{ fontSize: '1.05rem', color: c.accent }}>{c.artist}</h4>
              <p style={{ fontSize: '0.88rem', color: '#cbd5e1', marginTop: '0.25rem' }}>{c.subtitle}</p>
            </div>
          ))}
        </div>

        {/* DHH Quiz */}
        <QuizEngine
          title="HOW WELL DO YOU KNOW DHH?"
          bank={DHH_QUIZ_BANK}
          accentColor="#fb7185"
          count={10}
        />
      </div>
    </section>
  );
}
