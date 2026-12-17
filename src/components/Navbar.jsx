import { useState } from 'react';
import { Menu, X, Terminal, Sparkles } from 'lucide-react';

const NAV_LINKS = [
  { label: 'HOME', href: '#hero' },
  { label: 'ABOUT', href: '#about' },
  { label: 'EDUCATION', href: '#education' },
  { label: 'TECH', href: '#tech-zone' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'KOHLI', href: '#kohli-zone' },
  { label: 'DHH', href: '#music-zone' },
  { label: 'TRAVEL', href: '#travel-zone' },
  { label: 'CONTACT', href: '#contact' },
];

export default function Navbar({ onReplayIntro }) {
  const [open, setOpen] = useState(false);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: 'rgba(4, 6, 11, 0.82)',
        backdropFilter: 'blur(14px)',
        borderBottom: '1px solid rgba(0, 212, 255, 0.16)',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0.8rem 1.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <a
          href="#hero"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.55rem',
            textDecoration: 'none',
            color: '#f1f5f9',
          }}
        >
          <Terminal size={20} color="#00ff88" />
          <span className="font-display" style={{ fontWeight: 800, fontSize: '1.05rem', letterSpacing: '0.1em' }}>
            PIYUSH<span style={{ color: '#00ff88' }}>.EXE</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav
          className="desktop-nav"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.15rem',
          }}
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono"
              style={{
                fontSize: '0.76rem',
                color: '#cbd5e1',
                textDecoration: 'none',
                letterSpacing: '0.08em',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#00ff88')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#cbd5e1')}
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={onReplayIntro}
            className="font-mono"
            title="Replay Kohli & Seedhe Maut Intro"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              background: 'rgba(168, 85, 247, 0.14)',
              border: '1px solid rgba(168, 85, 247, 0.45)',
              color: '#e9d5ff',
              padding: '0.35rem 0.7rem',
              borderRadius: '8px',
              fontSize: '0.72rem',
              cursor: 'pointer',
            }}
          >
            <Sparkles size={13} />
            INTRO
          </button>
        </nav>

        {/* Mobile toggle */}
        <button
          className="mobile-menu-btn"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
          style={{
            display: 'none',
            background: 'transparent',
            border: '1px solid rgba(0, 212, 255, 0.35)',
            color: '#00d4ff',
            padding: '0.4rem',
            borderRadius: '8px',
            cursor: 'pointer',
          }}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div
          style={{
            background: 'rgba(6, 10, 18, 0.96)',
            borderTop: '1px solid rgba(0, 212, 255, 0.15)',
            padding: '1rem 1.25rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.85rem',
          }}
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="font-mono"
              style={{
                fontSize: '0.9rem',
                color: '#e2e8f0',
                textDecoration: 'none',
                padding: '0.3rem 0',
              }}
            >
              &gt; {item.label}
            </a>
          ))}
          <button
            onClick={() => {
              setOpen(false);
              onReplayIntro();
            }}
            className="btn-neon btn-neon-outline"
            style={{ width: '100%', marginTop: '0.4rem' }}
          >
            <Sparkles size={15} /> Replay Intro
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 960px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
        }
      `}</style>
    </header>
  );
}
