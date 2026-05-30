import { useEffect, useRef } from 'react';

export default function BrutalDivider() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrame: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = 200;
    };
    resize();
    window.addEventListener('resize', resize);

    let t = 0;
    const draw = () => {
      t += 0.02;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw chaotic horizontal lines
      for (let i = 0; i < 40; i++) {
        const y = (canvas.height / 40) * i;
        const offsetX = Math.sin(t + i * 0.3) * 30;
        
        ctx.beginPath();
        ctx.moveTo(offsetX, y);
        ctx.lineTo(canvas.width + offsetX, y);
        
        const alpha = 0.02 + Math.abs(Math.sin(t + i * 0.2)) * 0.06;
        ctx.strokeStyle = i % 2 === 0 ? `rgba(255, 0, 51, ${alpha})` : `rgba(57, 255, 20, ${alpha * 0.5})`;
        ctx.lineWidth = 0.5 + Math.sin(t * 2 + i) * 0.5;
        ctx.stroke();
      }

      // Center text
      ctx.font = `100px 'Syne', sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillStyle = `rgba(232, 228, 221, ${0.03 + Math.sin(t) * 0.02})`;
      ctx.fillText('⬡', canvas.width / 2, canvas.height / 2 + 35);

      animFrame = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="relative h-[120px] md:h-[200px] flex items-center justify-center overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div className="relative z-10">
        <span className="font-mono text-[9px] tracking-[1em] text-ash/30 uppercase">
          ◆ TRANSMISSION INTERRUPTION ◆
        </span>
      </div>
    </div>
  );
}
