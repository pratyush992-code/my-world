import { Phone, Mail, Github, Instagram, Linkedin, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function ContactSection() {
  return (
    <section id="contact" className="section-container">
      <div className="section-header" style={{ textAlign: 'center' }}>
        <div className="section-tag">12 // CONTACT DASHBOARD</div>
        <h2 className="section-title">
          LET&apos;S CONNECT AND <span className="gradient-text">BUILD SOMETHING COOL.</span>
        </h2>
        <p style={{ color: '#94a3b8', marginTop: '0.5rem' }}>
          {PERSONAL_INFO.fullName} ({PERSONAL_INFO.nickname})
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.25rem',
        }}
      >
        {/* Phone */}
        <a
          href={`tel:${PERSONAL_INFO.phone}`}
          className="glass-card"
          style={{ padding: '1.5rem', textDecoration: 'none', color: '#f8fafc', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
        >
          <Phone size={22} color="#00ff88" />
          <div className="font-display" style={{ fontSize: '1rem', fontWeight: 700 }}>PHONE</div>
          <div className="font-mono" style={{ fontSize: '0.88rem', color: '#00ff88' }}>{PERSONAL_INFO.phone}</div>
          <span className="font-mono" style={{ fontSize: '0.72rem', color: '#94a3b8' }}>Click to call →</span>
        </a>

        {/* Email */}
        <a
          href={`mailto:${PERSONAL_INFO.email}`}
          className="glass-card"
          style={{ padding: '1.5rem', textDecoration: 'none', color: '#f8fafc', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
        >
          <Mail size={22} color="#00d4ff" />
          <div className="font-display" style={{ fontSize: '1rem', fontWeight: 700 }}>EMAIL</div>
          <div className="font-mono" style={{ fontSize: '0.82rem', color: '#00d4ff', wordBreak: 'break-all' }}>{PERSONAL_INFO.email}</div>
          <span className="font-mono" style={{ fontSize: '0.72rem', color: '#94a3b8' }}>Click to email →</span>
        </a>

        {/* GitHub */}
        <a
          href={PERSONAL_INFO.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-card"
          style={{ padding: '1.5rem', textDecoration: 'none', color: '#f8fafc', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
        >
          <Github size={22} color="#f8fafc" />
          <div className="font-display" style={{ fontSize: '1rem', fontWeight: 700 }}>GITHUB</div>
          <div className="font-mono" style={{ fontSize: '0.85rem', color: '#cbd5e1' }}>@{PERSONAL_INFO.githubUsername}</div>
          <span className="font-mono" style={{ fontSize: '0.72rem', color: '#00ff88', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
            Open Profile <ExternalLink size={12} />
          </span>
        </a>

        {/* Instagram */}
        <a
          href={PERSONAL_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-card"
          style={{ padding: '1.5rem', textDecoration: 'none', color: '#f8fafc', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
        >
          <Instagram size={22} color="#f43f5e" />
          <div className="font-display" style={{ fontSize: '1rem', fontWeight: 700 }}>INSTAGRAM</div>
          <div className="font-mono" style={{ fontSize: '0.85rem', color: '#fda4af' }}>@{PERSONAL_INFO.instagramUsername}</div>
          <span className="font-mono" style={{ fontSize: '0.72rem', color: '#f43f5e', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
            Open Profile <ExternalLink size={12} />
          </span>
        </a>

        {/* LinkedIn Placeholder */}
        <div
          className="glass-card"
          style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', opacity: 0.85 }}
        >
          <Linkedin size={22} color="#38bdf8" />
          <div className="font-display" style={{ fontSize: '1rem', fontWeight: 700 }}>LINKEDIN</div>
          <div className="font-mono" style={{ fontSize: '0.82rem', color: '#94a3b8' }}>{PERSONAL_INFO.linkedinPlaceholder}</div>
          <span className="font-mono" style={{ fontSize: '0.72rem', color: '#64748b' }}>URL will be added soon</span>
        </div>
      </div>

      <footer style={{ textAlign: 'center', marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <p className="font-mono" style={{ fontSize: '0.78rem', color: '#64748b' }}>
          PIYUSH.EXE — THE DIGITAL WORLD OF PRATYUSH KUMAR MISHRA • BUILT WITH REACT &amp; NEON ENERGY
        </p>
      </footer>
    </section>
  );
}
