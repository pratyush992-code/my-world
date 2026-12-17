import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolioData';

export default function EducationSection() {
  return (
    <section id="education" className="section-container">
      <div className="section-header">
        <div className="section-tag">02 // ACADEMIC JOURNEY</div>
        <h2 className="section-title">
          EDUCATION <span className="gradient-text">TIMELINE</span>
        </h2>
      </div>

      <div style={{ position: 'relative', paddingLeft: '2rem', borderLeft: '2px solid rgba(0, 212, 255, 0.28)' }}>
        {EDUCATION_TIMELINE.map((item, idx) => (
          <motion.div
            key={item.institution}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: idx * 0.1 }}
            style={{ position: 'relative', marginBottom: idx === EDUCATION_TIMELINE.length - 1 ? 0 : '2rem' }}
          >
            {/* Glowing Milestone Node */}
            <div
              style={{
                position: 'absolute',
                left: '-2.62rem',
                top: '1.25rem',
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                background: item.color,
                boxShadow: `0 0 18px ${item.color}`,
                border: '3px solid #04060b',
              }}
            />

            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <span className="font-mono" style={{ fontSize: '0.78rem', color: item.color }}>
                  {item.period}
                </span>
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.68rem',
                    padding: '0.2rem 0.6rem',
                    borderRadius: '999px',
                    background: `${item.color}18`,
                    border: `1px solid ${item.color}55`,
                    color: item.color,
                  }}
                >
                  {item.status}
                </span>
              </div>

              <h3 className="font-display" style={{ fontSize: '1.2rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <GraduationCap size={20} color={item.color} />
                {item.institution}
              </h3>
              <p style={{ color: '#cbd5e1', fontSize: '0.94rem' }}>{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
