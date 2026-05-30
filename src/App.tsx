import { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import Marquee from './components/Marquee';
import ManifestoSection from './components/ManifestoSection';
import WorksSection from './components/WorksSection';
import SignatureMoment from './components/SignatureMoment';
import CollectiveSection from './components/CollectiveSection';
import BrutalDivider from './components/BrutalDivider';
import TransmissionSection from './components/TransmissionSection';
import Footer from './components/Footer';

function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    let lenisInstance: any = null;

    const initLenis = async () => {
      try {
        const { default: Lenis } = await import('lenis');
        lenisInstance = new Lenis({
          duration: 1.2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          wheelMultiplier: 0.8,
          touchMultiplier: 2,
        });

        function raf(time: number) {
          lenisInstance.raf.update(time);
          requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
      } catch {
        // Fallback: smooth scrolling via CSS
        document.documentElement.style.scrollBehavior = 'smooth';
      }
    };

    initLenis();

    return () => {
      if (lenisInstance) {
        try { lenisInstance.destroy(); } catch {}
      }
    };
  }, []);

  return <>{children}</>;
}

export default function App() {
  const [loading, setLoading] = useState(true);

  if (loading) {
    return <LoadingScreen onComplete={() => setLoading(false)} />;
  }

  return (
    <SmoothScrollProvider>
      <div className="scanlines relative">
        {/* Noise Overlay */}
        <div className="noise-overlay" />
        
        {/* Vignette */}
        <div className="vignette" />
        
        {/* Custom Cursor */}
        <CustomCursor />
        
        {/* Navigation */}
        <Navigation />

        {/* Main Content */}
        <main>
          <HeroSection />

          {/* Marquee Divider */}
          <Marquee direction="left">
            <span className="font-mono text-xs tracking-[0.5em] text-ash/30 uppercase">
              DISCOMFORT IS A FEATURE // NOT A BUG // VOID PROTOCOL // ALL RIGHTS REVERSED // DIGITAL CHAOS // SECTOR-7 // 
            </span>
          </Marquee>

          <ManifestoSection />

          {/* Marquee Divider 2 */}
          <Marquee direction="right">
            <span className="font-mono text-xs tracking-[0.5em] text-ash/30 uppercase">
              WE ARE THE ERROR // CORRUPT THE SIGNAL // BREAK THE GRID // DIGITAL TERRORISM // AESTHETIC VIOLENCE // 
            </span>
          </Marquee>

          <WorksSection />

          <BrutalDivider />

          <SignatureMoment />

          <CollectiveSection />

          {/* Marquee Divider 3 */}
          <Marquee direction="left">
            <span className="font-mono text-xs tracking-[0.5em] text-ash/30 uppercase">
              TRANSMISSION ACTIVE // FREQUENCY 7.7.1 // DEEP NET // SECTOR-7 // ALL SIGNALS MONITORED // VOID PROTOCOL // 
            </span>
          </Marquee>

          <TransmissionSection />
        </main>

        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}
