import { useEffect, useState } from 'react';
import { Cake, PartyPopper, Sparkles } from 'lucide-react';

function getBirthdayState() {
  const now = new Date();
  const year = now.getFullYear();
  const isBirthdayToday = now.getMonth() === 11 && now.getDate() === 22;

  let target = new Date(year, 11, 22, 0, 0, 0);
  if (now > target && !isBirthdayToday) {
    target = new Date(year + 1, 11, 22, 0, 0, 0);
  }
  // If today is Dec 22, countdown to next year's Dec 22 is shown after midnight,
  // while celebrating today!
  const diff = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { isBirthdayToday, days, hours, minutes, seconds };
}

export default function BirthdaySection() {
  const [time, setTime] = useState(getBirthdayState);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(getBirthdayState());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: 'DAYS', value: time.days },
    { label: 'HOURS', value: time.hours },
    { label: 'MINUTES', value: time.minutes },
    { label: 'SECONDS', value: time.seconds },
  ];

  return (
    <section
      id="birthday"
      style={{
        position: 'relative',
        background: 'radial-gradient(circle at center, rgba(168, 85, 247, 0.16), rgba(4, 6, 11, 0.98) 70%)',
        borderTop: '1px solid rgba(168, 85, 247, 0.25)',
      }}
    >
      <div className="section-container" style={{ textAlign: 'center' }}>
        <div className="section-tag" style={{ color: '#e9d5ff', borderColor: 'rgba(168,85,247,0.45)', background: 'rgba(168,85,247,0.14)' }}>
          11 // BIRTHDAY COUNTDOWN — 22 DECEMBER
        </div>

        <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>
          ANOTHER YEAR. <span className="gradient-text">ANOTHER LEVEL UNLOCKED.</span>
        </h2>

        <div className="font-display" style={{ fontSize: '1.15rem', color: '#00ff88', letterSpacing: '0.14em', marginBottom: '2rem' }}>
          <Sparkles size={16} style={{ display: 'inline', verticalAlign: 'middle' }} /> LEVEL UP: PIYUSH
        </div>

        {time.isBirthdayToday ? (
          <div className="glass-card" style={{ padding: '2.5rem', maxWidth: '640px', margin: '0 auto', borderColor: '#00ff88' }}>
            <PartyPopper size={44} color="#fbbf24" style={{ margin: '0 auto 0.75rem' }} />
            <h3 className="font-display" style={{ fontSize: '2rem', color: '#00ff88', marginBottom: '0.5rem' }}>
              HAPPY BIRTHDAY PIYUSH!
            </h3>
            <p style={{ color: '#e2e8f0' }}>
              New level unlocked! Wishing you an incredible year of code, mountains, cricket, and memories.
            </p>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
              gap: '1rem',
              maxWidth: '700px',
              margin: '0 auto 2rem',
            }}
          >
            {units.map((u) => (
              <div
                key={u.label}
                className="glass-card"
                style={{
                  padding: '1.4rem 1rem',
                  borderColor: 'rgba(168, 85, 247, 0.35)',
                  boxShadow: '0 0 24px rgba(168, 85, 247, 0.14)',
                }}
              >
                <div className="font-display" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.7rem)', fontWeight: 900, color: '#00d4ff' }}>
                  {String(u.value).padStart(2, '0')}
                </div>
                <div className="font-mono" style={{ fontSize: '0.75rem', color: '#cbd5e1', letterSpacing: '0.12em', marginTop: '0.25rem' }}>
                  {u.label}
                </div>
              </div>
            ))}
          </div>
        )}

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', color: '#fbbf24', fontSize: '0.92rem' }} className="font-mono">
          <Cake size={18} /> Born 22 December 2006 • Next Birthday Countdown Live
        </div>
      </div>
    </section>
  );
}
