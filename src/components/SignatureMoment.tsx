import { useEffect, useRef, useState } from 'react';

export default function SignatureMoment() {
  const sectionRef = useRef<HTMLElement>(null);
  const [triggered, setTriggered] = useState(false);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered) {
          setTriggered(true);
          setPhase(1);
          setTimeout(() => setPhase(2), 800);
          setTimeout(() => setPhase(3), 1600);
          setTimeout(() => setPhase(4), 2400);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [triggered]);

  return (
    <section id="signal-break" ref={sectionRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-void">
      {/* Phase-based background */}
      <div
        className="absolute inset-0 transition-all duration-1000"
        style={{
          background: phase >= 2
            ? 'radial-gradient(circle at center, rgba(255,0,51,0.15), #0a0a0a 70%)'
            : phase >= 3
            ? 'radial-gradient(circle at center, rgba(57,255,20,0.1), rgba(255,0,51,0.05), #0a0a0a 70%)'
            : phase >= 4
            ? 'radial-gradient(circle at center, rgba(0,240,255,0.1), #0a0a0a 70%)'
            : '#0a0a0a',
        }}
      />

      {/* Distortion canvas */}
      {phase >= 2 && (
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0" style={{
            backgroundImage: `repeating-linear-gradient(${phase >= 3 ? '0deg' : '45deg'}, transparent, transparent 2px, rgba(255,0,51,0.03) 2px, rgba(255,0,51,0.03) 4px)`,
          }} />
        </div>
      )}

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 md:px-10">
        {/* Phase 1: Build tension */}
        <div
          className={`transition-all duration-700 ${triggered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <p className="font-mono text-[10px] tracking-[0.6em] text-ash mb-8 uppercase">
            WARNING: REALITY BREACH DETECTED
          </p>
        </div>

        {/* Phase 2: The message appears */}
        <div
          className={`transition-all duration-1000 ${phase >= 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}`}
        >
          <h2
            className="font-display font-extrabold text-[clamp(3rem,12vw,12rem)] leading-[0.8] tracking-tighter glitch-text"
            data-text="BREAK"
            style={{
              color: phase >= 3 ? '#ff0033' : '#e8e4dd',
              textShadow: phase >= 3
                ? '0 0 60px rgba(255,0,51,0.5), 0 0 120px rgba(255,0,51,0.2)'
                : 'none',
            }}
          >
            BREAK
          </h2>
        </div>

        {/* Phase 3: Sub-message */}
        <div
          className={`transition-all duration-700 mt-8 ${phase >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <p className="font-mono text-xs md:text-sm text-ash/70 max-w-md leading-relaxed">
            This is not a design choice. This is a declaration of war
            <br />
            against everything you expect from the web.
          </p>
        </div>

        {/* Phase 4: Final state */}
        <div
          className={`transition-all duration-1000 mt-12 ${phase >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <div className="font-mono text-[9px] tracking-[0.5em] text-blood/60 uppercase flex items-center gap-4">
            <span className="w-8 h-[1px] bg-blood/40" />
            SIGNAL RESTORED // CONTINUE DESCENT
            <span className="w-8 h-[1px] bg-blood/40" />
          </div>
        </div>

        {/* Floating code fragments */}
        {phase >= 4 && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(8)].map((_, i) => (
              <span
                key={i}
                className="absolute font-mono text-[8px] text-ash/10"
                style={{
                  left: `${10 + Math.random() * 80}%`,
                  top: `${20 + Math.random() * 60}%`,
                  animation: `float ${3 + Math.random() * 4}s ease-in-out infinite alternate`,
                  animationDelay: `${Math.random() * 2}s`,
                }}
              >
                {['0xFF', 'null', 'void', 'NaN', 'ERR', 'NULL', 'VOID', 'nil'][i]}
              </span>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes float {
          0% { transform: translateY(0px) rotate(0deg); opacity: 0.1; }
          50% { opacity: 0.3; }
          100% { transform: translateY(-30px) rotate(5deg); opacity: 0.05; }
        }
      `}</style>
    </section>
  );
}
