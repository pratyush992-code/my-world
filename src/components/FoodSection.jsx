import { motion } from 'framer-motion';
import { UtensilsCrossed } from 'lucide-react';
import { REGIONAL_FOODS } from '../data/portfolioData';

export default function FoodSection() {
  return (
    <section id="food-zone" className="section-container">
      <div className="section-header">
        <div className="section-tag">08 // FOOD EXPLORER</div>
        <h2 className="section-title">
          REGIONAL <span className="gradient-text">FLAVOURS</span>
        </h2>
        <p style={{ color: '#cbd5e1', marginTop: '0.5rem', fontSize: '1.02rem' }}>
          &ldquo;Different places, different cultures, different flavours. Always hungry for something new.&rdquo;
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.25rem',
        }}
      >
        {REGIONAL_FOODS.map((item) => (
          <motion.div key={item.dish} whileHover={{ y: -5 }} className="glass-card" style={{ overflow: 'hidden' }}>
            <div style={{ height: '165px', overflow: 'hidden', position: 'relative' }}>
              <img
                src={item.image}
                alt={item.dish}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <span
                className="font-mono"
                style={{
                  position: 'absolute',
                  top: '0.75rem',
                  left: '0.75rem',
                  fontSize: '0.7rem',
                  background: 'rgba(4, 6, 11, 0.85)',
                  color: '#00ff88',
                  padding: '0.25rem 0.6rem',
                  borderRadius: '999px',
                  border: '1px solid rgba(0,255,136,0.35)',
                }}
              >
                {item.state}
              </span>
            </div>
            <div style={{ padding: '1.25rem' }}>
              <h3 className="font-display" style={{ fontSize: '1.08rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.4rem' }}>
                <UtensilsCrossed size={16} color="#fbbf24" /> {item.dish}
              </h3>
              <p style={{ fontSize: '0.88rem', color: '#cbd5e1' }}>{item.note}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
