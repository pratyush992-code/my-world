import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Users, Mountain, Code2, Trophy, Music } from 'lucide-react';
import { ABOUT_MODES } from '../data/portfolioData';

const ICONS = {
  introvert: User,
  social: Users,
  explorer: Mountain,
  tech: Code2,
  cricket: Trophy,
  music: Music,
};

export default function AboutSection() {
  const [activeId, setActiveId] = useState(null);

  return (
    <section id="about" className="section-container">
      <div className="section-header">
        <div className="section-tag">01 // THE HUMAN BEHIND THE SCREEN</div>
        <h2 className="section-title">
          ABOUT <span className="gradient-text">ME</span>
        </h2>
      </div>

      <div
        className="glass-card"
        style={{
          padding: '2rem',
          marginBottom: '2.5rem',
          borderLeft: '4px solid #00d4ff',
        }}
      >
        <p style={{ color: '#e2e8f0', fontSize: '1.04rem', marginBottom: '1rem' }}>
          I&apos;m Pratyush, but most people call me Piyush. I&apos;m someone who enjoys his own company but also loves being
          around the right people. Somewhere between being an introvert and an ambivert, I enjoy making new friends,
          creating memories, travelling, exploring new experiences and spending quality time with people who matter.
        </p>
        <p style={{ color: '#cbd5e1', fontSize: '1.02rem', marginBottom: '1rem' }}>
          I&apos;m currently pursuing technology and exploring the fascinating world of programming, development and innovation.
        </p>
        <p style={{ color: '#94a3b8', fontSize: '1rem' }}>
          Outside technology, you&apos;ll probably find me watching cricket, listening to DHH, exploring mountains,
          discovering regional food or watching a good thriller.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.25rem',
        }}
      >
        {ABOUT_MODES.map((mode) => {
          const Icon = ICONS[mode.id] || User;
          const isActive = activeId === mode.id;

          return (
            <motion.div
              key={mode.id}
              whileHover={{ y: -6 }}
              onMouseEnter={() => setActiveId(mode.id)}
              onMouseLeave={() => setActiveId(null)}
              onClick={() => setActiveId(isActive ? null : mode.id)}
              className="glass-card"
              style={{
                padding: '1.5rem',
                cursor: 'pointer',
                borderColor: isActive ? mode.color : 'rgba(255,255,255,0.08)',
                boxShadow: isActive ? `0 0 28px ${mode.color}33` : 'none',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: `${mode.color}20`,
                    border: `1px solid ${mode.color}55`,
                  }}
                >
                  <Icon size={20} color={mode.color} />
                </div>
                <span className="font-mono" style={{ fontSize: '0.68rem', color: mode.color, letterSpacing: '0.1em' }}>
                  {mode.badge}
                </span>
              </div>

              <h3 className="font-display" style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.45rem' }}>
                {mode.title}
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>
                {isActive ? mode.detail : mode.short}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
