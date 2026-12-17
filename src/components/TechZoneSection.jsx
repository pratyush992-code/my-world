import { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Github, ExternalLink, Activity } from 'lucide-react';
import { TECH_SKILLS, PERSONAL_INFO } from '../data/portfolioData';

const COMMAND_RESPONSES = {
  help: 'Available commands: whoami, skills, goals, kohli, dhh, clear',
  whoami: 'Pratyush Kumar Mishra (Piyush) — First-Year Tech Student @ Newton School of Technology, Rishihood University.',
  skills: 'Learning & Exploring: Python, HTML, CSS, JavaScript, Git & GitHub, Linux Terminal, Problem Solving, Web Dev.',
  goals: 'Current Mission: Build strong fundamentals, ship beginner projects, and keep learning every day.',
  kohli: 'King Kohli #18 — Passion, consistency, aggression, and the hunger to improve.',
  dhh: 'Seedhe Maut (Encore ABJ & Calm) — TBSM! Check out the DHH Culture section below.',
};

// Illustrative 14x7 sample grid (clearly labelled as illustrative)
const SAMPLE_GRID = Array.from({ length: 98 }, (_, i) => ((i * 7 + 3) % 5));

export default function TechZoneSection() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'sys', text: 'PIYUSH.EXE Terminal v1.0 — Type "help" to see commands.' },
  ]);

  const handleCommand = (e) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setHistory([{ type: 'sys', text: 'Terminal cleared. Type "help" for commands.' }]);
      setInput('');
      return;
    }
    const reply = COMMAND_RESPONSES[cmd] || `Command not found: "${cmd}". Type "help" for available commands.`;
    setHistory((prev) => [...prev, { type: 'user', text: `$ ${cmd}` }, { type: 'sys', text: reply }]);
    setInput('');
  };

  const gridColors = ['rgba(255,255,255,0.05)', '#064e3b', '#047857', '#10b981', '#00ff88'];

  return (
    <section id="tech-zone" className="section-container">
      <div className="section-header">
        <div className="section-tag">03 // DEVELOPER DASHBOARD</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          <h2 className="section-title">
            BUILDING, BREAKING AND <span className="gradient-text">LEARNING.</span>
          </h2>
          <span
            className="font-mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.45rem 0.9rem',
              borderRadius: '999px',
              background: 'rgba(0, 255, 136, 0.12)',
              border: '1px solid rgba(0, 255, 136, 0.4)',
              color: '#00ff88',
              fontSize: '0.78rem',
            }}
          >
            <Activity size={14} /> STATUS: CURRENTLY LEARNING
          </span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {/* Skills Progress Bars */}
        <div className="glass-card" style={{ padding: '1.75rem' }}>
          <h3 className="font-display" style={{ fontSize: '1.1rem', marginBottom: '0.35rem' }}>
            LEARNING &amp; EXPLORATION AREAS
          </h3>
          <p className="font-mono" style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '1.25rem' }}>
            * First-year student progress (editable placeholder levels)
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
            {TECH_SKILLS.map((skill) => (
              <div key={skill.name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.3rem' }}>
                  <span>{skill.name}</span>
                  <span className="font-mono" style={{ color: '#00d4ff', fontSize: '0.75rem' }}>
                    {skill.tag} ({skill.level}%)
                  </span>
                </div>
                <div style={{ height: '7px', background: 'rgba(255,255,255,0.08)', borderRadius: '999px', overflow: 'hidden' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    style={{
                      height: '100%',
                      background: 'linear-gradient(90deg, #00ff88, #00d4ff)',
                      borderRadius: '999px',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Terminal + GitHub Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="glass-card" style={{ padding: '1.5rem', background: 'rgba(5, 9, 17, 0.9)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.6rem' }}>
              <Terminal size={16} color="#00ff88" />
              <span className="font-mono" style={{ fontSize: '0.8rem', color: '#00ff88' }}>
                piyush@newton-tech:~$
              </span>
            </div>

            <div
              className="font-mono"
              style={{
                height: '175px',
                overflowY: 'auto',
                fontSize: '0.8rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.45rem',
                marginBottom: '0.75rem',
              }}
            >
              {history.map((line, i) => (
                <div key={i} style={{ color: line.type === 'user' ? '#00d4ff' : '#cbd5e1' }}>
                  {line.text}
                </div>
              ))}
            </div>

            <form onSubmit={handleCommand} style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a command (e.g. help, skills)..."
                className="font-mono"
                style={{
                  flex: 1,
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(0, 212, 255, 0.3)',
                  borderRadius: '8px',
                  padding: '0.5rem 0.75rem',
                  color: '#f8fafc',
                  fontSize: '0.8rem',
                  outline: 'none',
                }}
              />
              <button type="submit" className="btn-neon btn-neon-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.75rem' }}>
                RUN
              </button>
            </form>
          </div>

          {/* GitHub Profile Card */}
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ padding: '0.65rem', borderRadius: '12px', background: 'rgba(255,255,255,0.07)' }}>
                  <Github size={24} color="#f8fafc" />
                </div>
                <div>
                  <div className="font-display" style={{ fontSize: '1rem', fontWeight: 700 }}>
                    @{PERSONAL_INFO.githubUsername}
                  </div>
                  <div className="font-mono" style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                    GitHub Developer Profile
                  </div>
                </div>
              </div>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-neon btn-neon-outline"
                style={{ padding: '0.55rem 1rem', fontSize: '0.75rem' }}
              >
                EXPLORE MY GITHUB <ExternalLink size={14} />
              </a>
            </div>

            <div className="font-mono" style={{ fontSize: '0.72rem', color: '#94a3b8', marginBottom: '0.5rem' }}>
              CONTRIBUTION GRID (ILLUSTRATIVE SAMPLE DATA)
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(14, 1fr)', gap: '4px' }}>
              {SAMPLE_GRID.map((lvl, idx) => (
                <div
                  key={idx}
                  style={{
                    aspectRatio: '1',
                    borderRadius: '3px',
                    background: gridColors[lvl],
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
