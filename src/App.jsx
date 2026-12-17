import { useState } from 'react';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import IntroOverlay from './components/IntroOverlay';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import EducationSection from './components/EducationSection';
import TechZoneSection from './components/TechZoneSection';
import ProjectsSection from './components/ProjectsSection';
import KohliZoneSection from './components/KohliZoneSection';
import MusicZoneSection from './components/MusicZoneSection';
import TravelSection from './components/TravelSection';
import FoodSection from './components/FoodSection';
import MoviesSection from './components/MoviesSection';
import MemoriesSection from './components/MemoriesSection';
import BirthdaySection from './components/BirthdaySection';
import ContactSection from './components/ContactSection';
import FloatingHud from './components/FloatingHud';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  const handleJumpTo = (hash) => {
    setShowIntro(false);
    setTimeout(() => {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <ParticleBackground />
      {showIntro && (
        <IntroOverlay
          onComplete={() => setShowIntro(false)}
          onJumpTo={handleJumpTo}
        />
      )}
      <Navbar onReplayIntro={() => setShowIntro(true)} />
      <main>
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <TechZoneSection />
        <ProjectsSection />
        <KohliZoneSection />
        <MusicZoneSection />
        <TravelSection />
        <FoodSection />
        <MoviesSection />
        <MemoriesSection />
        <BirthdaySection />
        <ContactSection />
      </main>
      <FloatingHud />
    </div>
  );
}
