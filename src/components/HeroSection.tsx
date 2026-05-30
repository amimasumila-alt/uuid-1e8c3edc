import { useEffect, useRef, useState } from 'react';

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [, setTime] = useState(0);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrame: number;
    let t = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      t += 0.005;
      setTime(t);
      ctx.fillStyle = 'rgba(10, 10, 10, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw distortion lines that react to mouse
      const lines = 15;
      for (let i = 0; i < lines; i++) {
        const y = (canvas.height / lines) * i + Math.sin(t * 2 + i * 0.5) * 20;
        const distFromMouse = Math.abs(y / canvas.height - mousePos.y);
        const influence = Math.max(0, 1 - distFromMouse * 3);

        ctx.beginPath();
        ctx.moveTo(0, y);

        for (let x = 0; x <= canvas.width; x += 10) {
          const distortion = Math.sin(x * 0.003 + t * 3 + i) * (10 + influence * 30);
          ctx.lineTo(x, y + distortion);
        }

        const alpha = 0.02 + influence * 0.08;
        ctx.strokeStyle = `rgba(255, 0, 51, ${alpha})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      // Floating particles
      for (let i = 0; i < 50; i++) {
        const px = (Math.sin(t + i * 7.3) * 0.5 + 0.5) * canvas.width;
        const py = (Math.cos(t * 0.7 + i * 3.1) * 0.5 + 0.5) * canvas.height;
        const size = 1 + Math.sin(t * 2 + i) * 0.5;

        ctx.fillStyle = `rgba(232, 228, 221, ${0.03 + Math.sin(t + i) * 0.02})`;
        ctx.fillRect(px, py, size, size);
      }

      animFrame = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener('resize', resize);
    };
  }, [mousePos]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-void/50 to-void z-[1]" />

      {/* Grid lines */}
      <div className="absolute inset-0 z-[1] opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(rgba(232,228,221,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(232,228,221,0.5) 1px, transparent 1px)',
        backgroundSize: '80px 80px',
      }} />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 md:px-10 text-center">
        {/* Tagline */}
        <div className="mb-6 md:mb-10">
          <span className="font-mono text-[9px] md:text-[10px] tracking-[0.6em] text-ash uppercase border border-ash/20 px-4 py-2">
            Unauthorized Digital Consciousness // Since 2027
          </span>
        </div>

        {/* Main Title - GLITCH */}
        <h1 className="font-display font-extrabold leading-[0.85] tracking-tighter mb-6 md:mb-10">
          <div className="text-[clamp(3.5rem,13vw,14rem)] text-bone">
            <span className="glitch-text" data-text="VOID">VOID</span>
          </div>
          <div className="text-[clamp(3.5rem,13vw,14rem)] text-stroke mt-[-0.15em] md:mt-[-0.25em]">
            PROTOCOL
          </div>
        </h1>

        {/* Subtext */}
        <p className="max-w-lg text-sm md:text-base text-ash leading-relaxed mb-10 font-light">
          We exist in the frequency between signal and static.
          <br />
          We are the architecture of digital unease.
        </p>

        {/* CTA */}
        <a
          data-hover
          href="#manifesto"
          className="group relative inline-flex items-center gap-3 font-mono text-xs tracking-[0.4em] text-bone hover:text-toxic transition-colors duration-300 uppercase"
        >
          <span className="w-8 h-[1px] bg-bone group-hover:bg-toxic transition-colors duration-300" />
          Enter the void
          <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="square" strokeLinejoin="miter" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>

      {/* Bottom scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3">
        <span className="font-mono text-[8px] tracking-[0.4em] text-ash/50 uppercase">Scroll to descend</span>
        <div className="w-[1px] h-12 relative overflow-hidden">
          <div className="absolute inset-x-0 h-full bg-gradient-to-b from-blood/0 via-blood to-blood/0 pulse-blood" />
        </div>
        <svg className="w-4 h-4 text-blood/40 pulse-blood" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
          <path strokeLinecap="square" strokeLinejoin="miter" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>

      {/* Floating coordinates */}
      <div className="absolute top-32 right-6 md:right-12 font-mono text-[8px] text-ash/30 tracking-widest hidden md:block z-10">
        <div>SYS.7.7.1</div>
        <div className="mt-1">████████</div>
        <div>░░░░░░░░</div>
      </div>
      <div className="absolute bottom-32 left-6 md:left-12 font-mono text-[8px] text-ash/30 tracking-widest hidden md:block z-10">
        <div>VOID PROTOCOL</div>
        <div className="mt-1">SECTOR-7</div>
        <div>DEEP NET</div>
      </div>
    </section>
  );
}
