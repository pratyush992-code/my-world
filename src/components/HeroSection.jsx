import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Compass, Cpu, ShieldCheck } from 'lucide-react';
import { PERSONAL_INFO, TYPING_ROLES, calculateAge } from '../data/portfolioData';

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const age = calculateAge(PERSONAL_INFO.dobIso);

  useEffect(() => {
    const current = TYPING_ROLES[roleIndex];
    const speed = deleting ? 35 : 70;

    const timer = setTimeout(() => {
      if (!deleting && charIndex < current.length) {
        setCharIndex((c) => c + 1);
      } else if (!deleting && charIndex === current.length) {
        setTimeout(() => setDeleting(true), 1200);
      } else if (deleting && charIndex > 0) {
        setCharIndex((c) => c - 1);
      } else {
        setDeleting(false);
        setRoleIndex((r) => (r + 1) % TYPING_ROLES.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [charIndex, deleting, roleIndex]);

  return (
    <section
      id="hero"
      className="cyber-grid-bg"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '5.5rem',
        paddingBottom: '3.5rem',
        position: 'relative',
      }}
    >
      <div
        className="section-container"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '3rem',
          alignItems: 'center',
          paddingTop: '1.5rem',
          paddingBottom: '1.5rem',
        }}
      >
        {/* Left: Identity & Copy */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="section-tag">
            <ShieldCheck size={14} /> SYSTEM ONLINE // AGE {age} // {PERSONAL_INFO.university.toUpperCase()}
          </div>

          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(1.9rem, 4.4vw, 3.25rem)',
              fontWeight: 900,
              lineHeight: 1.12,
              marginBottom: '0.65rem',
            }}
          >
            HEY, I&apos;M <span className="gradient-text">PRATYUSH KUMAR MISHRA</span>
          </h1>

          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(1.15rem, 2.4vw, 1.65rem)',
              fontWeight: 700,
              color: '#00d4ff',
              marginBottom: '1.1rem',
              letterSpacing: '0.04em',
            }}
          >
            BUT YOU CAN CALL ME <span className="neon-text-green">PIYUSH.</span>
          </h2>

          <p
            style={{
              fontSize: '1.08rem',
              color: '#cbd5e1',
              maxWidth: '580px',
              marginBottom: '1.25rem',
              borderLeft: '3px solid #00ff88',
              paddingLeft: '1rem',
            }}
          >
            &ldquo;An introvert with an explorer&apos;s soul, a tech enthusiast with a gamer&apos;s mindset.&rdquo;
          </p>

          {/* Typing Role */}
          <div
            className="font-mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'rgba(0, 212, 255, 0.08)',
              border: '1px solid rgba(0, 212, 255, 0.3)',
              padding: '0.55rem 1rem',
              borderRadius: '10px',
              marginBottom: '1.85rem',
              fontSize: '0.95rem',
              color: '#f8fafc',
              minWidth: '280px',
            }}
          >
            <Cpu size={16} color="#00ff88" />
            <span>&gt; {TYPING_ROLES[roleIndex].slice(0, charIndex)}</span>
            <span style={{ color: '#00ff88', animation: 'pulseGlow 1s infinite' }}>|</span>
          </div>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            <a href="#about" className="btn-neon btn-neon-primary">
              ENTER MY WORLD <ChevronRight size={17} />
            </a>
            <a href="#education" className="btn-neon btn-neon-outline">
              <Compass size={17} /> EXPLORE MY JOURNEY
            </a>
          </div>
        </motion.div>

        {/* Right: Personal Photograph with Glowing Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          style={{ display: 'flex', justifyContent: 'center' }}
        >
          <div
            className="animate-float"
            style={{
              position: 'relative',
              width: 'min(370px, 90vw)',
              borderRadius: '22px',
              padding: '10px',
              background: 'linear-gradient(135deg, rgba(0, 255, 136, 0.45), rgba(0, 212, 255, 0.45), rgba(168, 85, 247, 0.45))',
              boxShadow: '0 0 45px rgba(0, 212, 255, 0.25)',
            }}
          >
            <div
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                background: '#05070d',
                position: 'relative',
              }}
            >
              <img
                src="/images/piyush.jpg"
                alt="Pratyush Kumar Mishra (Piyush)"
                style={{
                  width: '100%',
                  height: '430px',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: '1rem',
                  background: 'linear-gradient(transparent, rgba(4, 6, 11, 0.94))',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div className="font-display" style={{ fontSize: '0.95rem', fontWeight: 800, color: '#00ff88' }}>
                    PIYUSH.EXE
                  </div>
                  <div className="font-mono" style={{ fontSize: '0.72rem', color: '#cbd5e1' }}>
                    DOB: {PERSONAL_INFO.dob}
                  </div>
                </div>
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.7rem',
                    padding: '0.25rem 0.6rem',
                    borderRadius: '999px',
                    background: 'rgba(0, 255, 136, 0.16)',
                    border: '1px solid rgba(0, 255, 136, 0.45)',
                    color: '#00ff88',
                  }}
                >
                  ONLINE
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
