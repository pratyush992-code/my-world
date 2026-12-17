import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Disc3, Trophy, ArrowRight } from 'lucide-react';

export default function IntroOverlay({ onComplete, onJumpTo }) {
  const [stage, setStage] = useState(0); // 0: boot, 1: kohli & seedhe maut, 2: ready
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 4;
      });
    }, 55);

    const t1 = setTimeout(() => setStage(1), 1300);
    const t2 = setTimeout(() => onComplete(), 4800);

    return () => {
      clearInterval(interval);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 100,
          background: 'radial-gradient(circle at center, #0b1224 0%, #03050a 80%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem',
          overflow: 'hidden',
        }}
      >
        {/* Top Skip */}
        <button
          onClick={onComplete}
          className="font-mono"
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.18)',
            color: '#cbd5e1',
            padding: '0.45rem 0.9rem',
            borderRadius: '8px',
            fontSize: '0.75rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
          }}
        >
          SKIP INTRO <ArrowRight size={14} />
        </button>

        {stage === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ textAlign: 'center', maxWidth: '520px', width: '100%' }}
          >
            <div className="font-mono" style={{ color: '#00ff88', fontSize: '0.85rem', letterSpacing: '0.2em', marginBottom: '0.75rem' }}>
              SYSTEM BOOT SEQUENCE // v2026.12
            </div>
            <h1 className="font-display" style={{ fontSize: 'clamp(1.5rem, 4vw, 2.3rem)', fontWeight: 900, marginBottom: '1.25rem' }}>
              INITIALIZING <span className="neon-text-blue">PIYUSH.EXE</span>...
            </h1>
            <div
              style={{
                width: '100%',
                height: '8px',
                background: 'rgba(255,255,255,0.08)',
                borderRadius: '999px',
                overflow: 'hidden',
                border: '1px solid rgba(0, 212, 255, 0.3)',
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #00ff88, #00d4ff, #a855f7)',
                  transition: 'width 0.08s linear',
                }}
              />
            </div>
            <div className="font-mono" style={{ marginTop: '0.8rem', fontSize: '0.78rem', color: '#94a3b8' }}>
              LOADING: TECH_CORE // BGMI_HUD // KOHLI_ARENA // DHH_FREQ ({progress}%)
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ maxWidth: '920px', width: '100%', textAlign: 'center' }}
          >
            <div className="font-mono" style={{ color: '#00ff88', fontSize: '0.8rem', letterSpacing: '0.18em', marginBottom: '0.6rem' }}>
              <Zap size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> TWO ICONS. ONE DIGITAL UNIVERSE.
            </div>
            <h2 className="font-display" style={{ fontSize: 'clamp(1.3rem, 3vw, 2rem)', marginBottom: '1.5rem' }}>
              SELECT A ZONE OR ENTER <span className="neon-text-green">PIYUSH.EXE</span>
            </h2>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '1.25rem',
                marginBottom: '1.75rem',
              }}
            >
              {/* Virat Kohli Stadium Card */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                onClick={() => onJumpTo('#kohli-zone')}
                style={{
                  textAlign: 'left',
                  cursor: 'pointer',
                  padding: '1.5rem',
                  borderRadius: '16px',
                  background: 'linear-gradient(145deg, rgba(15, 23, 42, 0.9), rgba(251, 191, 36, 0.14))',
                  border: '1px solid rgba(251, 191, 36, 0.5)',
                  boxShadow: '0 0 35px rgba(251, 191, 36, 0.18)',
                  color: '#f8fafc',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span className="font-mono" style={{ fontSize: '0.72rem', color: '#fbbf24', letterSpacing: '0.12em' }}>
                    STADIUM FLOODLIGHTS // #18
                  </span>
                  <Trophy size={20} color="#fbbf24" />
                </div>
                <div className="font-display" style={{ fontSize: '1.55rem', fontWeight: 900, color: '#fde68a' }}>
                  VIRAT KOHLI
                </div>
                <p style={{ fontSize: '0.88rem', color: '#cbd5e1', marginTop: '0.45rem' }}>
                  The King&apos;s Arena — Passion, consistency, aggression &amp; interactive cricket quiz.
                </p>
                <div className="font-mono" style={{ marginTop: '0.9rem', fontSize: '0.75rem', color: '#fbbf24' }}>
                  CLICK TO ENTER ARENA →
                </div>
              </motion.button>

              {/* Seedhe Maut Underground Card */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                onClick={() => onJumpTo('#music-zone')}
                style={{
                  textAlign: 'left',
                  cursor: 'pointer',
                  padding: '1.5rem',
                  borderRadius: '16px',
                  background: 'linear-gradient(145deg, rgba(15, 23, 42, 0.92), rgba(244, 63, 94, 0.16))',
                  border: '1px solid rgba(244, 63, 94, 0.5)',
                  boxShadow: '0 0 35px rgba(244, 63, 94, 0.2)',
                  color: '#f8fafc',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span className="font-mono" style={{ fontSize: '0.72rem', color: '#fb7185', letterSpacing: '0.12em' }}>
                    UNDERGROUND CONCERT // TBSM
                  </span>
                  <Disc3 size={20} color="#fb7185" />
                </div>
                <div className="font-display" style={{ fontSize: '1.55rem', fontWeight: 900, color: '#fecdd3' }}>
                  SEEDHE MAUT
                </div>
                <p style={{ fontSize: '0.88rem', color: '#cbd5e1', marginTop: '0.45rem' }}>
                  DHH Culture — Encore ABJ &amp; Calm, concert memories &amp; Desi Hip-Hop quiz.
                </p>
                <div className="font-mono" style={{ marginTop: '0.9rem', fontSize: '0.75rem', color: '#fb7185' }}>
                  CLICK TO ENTER DHH ZONE →
                </div>
              </motion.button>
            </div>

            <button onClick={onComplete} className="btn-neon btn-neon-primary">
              ENTER PIYUSH.EXE
            </button>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
