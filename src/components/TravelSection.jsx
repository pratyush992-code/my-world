import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Compass, Mountain } from 'lucide-react';
import { TRAVEL_DESTINATIONS, TRAVEL_BUCKET_LIST } from '../data/portfolioData';

export default function TravelSection() {
  const [selectedPin, setSelectedPin] = useState(TRAVEL_DESTINATIONS[0]);

  return (
    <section id="travel-zone" className="section-container">
      <div className="section-header">
        <div className="section-tag">07 // TRAVEL ZONE — MOUNTAINS ARE CALLING</div>
        <h2 className="section-title">
          THE WORLD IS TOO BIG TO <span className="gradient-text">STAY IN ONE PLACE.</span>
        </h2>
      </div>

      {/* Destination Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem',
        }}
      >
        {TRAVEL_DESTINATIONS.map((dest) => (
          <motion.div
            key={dest.id}
            whileHover={{ y: -6 }}
            onClick={() => setSelectedPin(dest)}
            className="glass-card"
            style={{
              overflow: 'hidden',
              cursor: 'pointer',
              borderColor: selectedPin.id === dest.id ? '#00ff88' : 'rgba(255,255,255,0.08)',
            }}
          >
            <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
              <img
                src={dest.image}
                alt={dest.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(transparent 35%, rgba(4,6,11,0.92))',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: '1.25rem',
                }}
              >
                <span className="font-mono" style={{ fontSize: '0.72rem', color: '#00ff88' }}>
                  <MapPin size={12} style={{ display: 'inline', verticalAlign: 'middle' }} /> {dest.region} • {dest.coords}
                </span>
                <h3 className="font-display" style={{ fontSize: '1.5rem', fontWeight: 900 }}>
                  {dest.name}
                </h3>
              </div>
            </div>

            <div style={{ padding: '1.5rem' }}>
              <p style={{ color: '#cbd5e1', fontSize: '0.94rem', marginBottom: '1rem' }}>{dest.description}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {dest.highlights.map((h) => (
                  <span
                    key={h}
                    className="font-mono"
                    style={{
                      fontSize: '0.72rem',
                      padding: '0.25rem 0.6rem',
                      borderRadius: '999px',
                      background: 'rgba(0, 255, 136, 0.1)',
                      border: '1px solid rgba(0, 255, 136, 0.3)',
                      color: '#6ee7b7',
                    }}
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Interactive Map Marker & Bucket List */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <Compass size={18} color="#00d4ff" />
            <h4 className="font-display" style={{ fontSize: '1rem' }}>ACTIVE MAP MARKER</h4>
          </div>
          <div className="font-mono" style={{ fontSize: '0.85rem', color: '#00ff88', marginBottom: '0.35rem' }}>
            PINNED: {selectedPin.name} ({selectedPin.region})
          </div>
          <p style={{ fontSize: '0.88rem', color: '#cbd5e1' }}>
            Coordinates: <span className="font-mono">{selectedPin.coords}</span> — Click either destination card above to switch marker.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <Mountain size={18} color="#a855f7" />
            <h4 className="font-display" style={{ fontSize: '1rem' }}>NEXT EXPLORATION BUCKET LIST</h4>
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {TRAVEL_BUCKET_LIST.map((place) => (
              <li key={place} className="font-mono" style={{ fontSize: '0.82rem', color: '#cbd5e1' }}>
                <span style={{ color: '#00ff88' }}>→</span> {place}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
