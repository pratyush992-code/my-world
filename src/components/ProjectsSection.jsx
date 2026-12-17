import { motion } from 'framer-motion';
import { FolderGit2, ExternalLink, Code } from 'lucide-react';
import { SAMPLE_PROJECTS } from '../data/portfolioData';

export default function ProjectsSection() {
  return (
    <section id="projects" className="section-container">
      <div className="section-header">
        <div className="section-tag">04 // MY BUILDING ZONE</div>
        <h2 className="section-title">
          PROJECTS &amp; <span className="gradient-text">EXPERIMENTS</span>
        </h2>
        <p style={{ color: '#94a3b8', marginTop: '0.5rem', maxWidth: '680px' }}>
          As a first-year technology student, these are beginner-level project concepts and learning builds I&apos;m exploring
          and expanding over time.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {SAMPLE_PROJECTS.map((proj) => (
          <motion.div
            key={proj.id}
            whileHover={{ y: -6 }}
            className="glass-card"
            style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
          >
            {/* Visual Banner */}
            <div
              style={{
                height: '120px',
                background: proj.gradient,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1.25rem',
                position: 'relative',
              }}
            >
              <Code size={38} color="rgba(4,6,11,0.8)" />
              <span
                className="font-mono"
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  background: 'rgba(4, 6, 11, 0.82)',
                  color: '#f8fafc',
                  padding: '0.3rem 0.65rem',
                  borderRadius: '999px',
                }}
              >
                {proj.badge}
              </span>
            </div>

            <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}>
              <div>
                <h3 className="font-display" style={{ fontSize: '1.12rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                  {proj.title}
                </h3>
                <p style={{ color: '#cbd5e1', fontSize: '0.9rem', marginBottom: '1rem' }}>{proj.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono"
                      style={{
                        fontSize: '0.72rem',
                        padding: '0.22rem 0.55rem',
                        borderRadius: '6px',
                        background: 'rgba(0, 212, 255, 0.1)',
                        border: '1px solid rgba(0, 212, 255, 0.25)',
                        color: '#7dd3fc',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', paddingTop: '0.5rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontSize: '0.78rem',
                    color: '#00ff88',
                    textDecoration: 'none',
                  }}
                >
                  <FolderGit2 size={15} /> GitHub Repo
                </a>
                {proj.demo ? (
                  <a
                    href={proj.demo}
                    className="font-mono"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.78rem',
                      color: '#00d4ff',
                      textDecoration: 'none',
                    }}
                  >
                    <ExternalLink size={15} /> Live Preview
                  </a>
                ) : (
                  <span className="font-mono" style={{ fontSize: '0.78rem', color: '#64748b' }}>
                    Demo: Coming Soon
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
