import { useEffect } from 'react';

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2400);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="loading-screen" style={{ animation: 'fadeOut 0.8s ease-in 2.1s forwards' }}>
      <div className="font-mono text-[10px] tracking-[0.5em] text-ash mb-8 uppercase">
        Initializing Void Protocol
      </div>
      <div className="loading-bar mb-4" />
      <div className="font-mono text-[10px] text-ash tracking-wider">
        DO NOT CLOSE THIS WINDOW
      </div>
      <style>{`
        @keyframes fadeOut {
          0% { opacity: 1; }
          100% { opacity: 0; pointer-events: none; }
        }
      `}</style>
    </div>
  );
}
