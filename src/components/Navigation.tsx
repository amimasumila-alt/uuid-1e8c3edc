import { useState, useEffect } from 'react';

const menuItems = [
  { label: '01 // MANIFESTO', href: '#manifesto' },
  { label: '02 // WORKS', href: '#works' },
  { label: '03 // SIGNAL BREAK', href: '#signal-break' },
  { label: '04 // COLLECTIVE', href: '#collective' },
  { label: '05 // TRANSMISSION', href: '#transmission' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Fixed Nav Trigger */}
      <nav className={`fixed top-0 left-0 right-0 z-[9990] flex items-center justify-between px-6 md:px-10 py-5 transition-all duration-500 ${scrolled ? 'bg-void/90 backdrop-blur-md' : ''}`}>
        <a href="#" className="font-display font-bold text-bone text-sm tracking-[0.3em] uppercase z-10">
          VOID<span className="text-blood">.</span>
        </a>

        <div className="flex items-center gap-6">
          <span className="hidden md:block font-mono text-[10px] text-ash tracking-widest">
            EST. 2027 // SECTOR-7
          </span>
          <button
            data-hover
            onClick={() => setIsOpen(!isOpen)}
            className="relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 z-10 group"
          >
            <span className={`block w-8 h-[1px] bg-bone transition-all duration-500 ${isOpen ? 'rotate-45 translate-y-[3.5px]' : ''}`} />
            <span className={`block w-8 h-[1px] bg-bone transition-all duration-500 ${isOpen ? '-rotate-45 -translate-y-[3.5px]' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Fullscreen Overlay */}
      <div
        className={`fixed inset-0 z-[9980] bg-void flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 opacity-5">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `linear-gradient(rgba(232,228,221,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(232,228,221,0.03) 1px, transparent 1px)`,
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        <ul className="relative z-10 flex flex-col items-center gap-2">
          {menuItems.map((item, i) => (
            <li key={item.label}>
              <a
                href={item.href}
                data-hover
                onClick={() => setIsOpen(false)}
                className="font-display font-extrabold text-[clamp(2rem,8vw,7rem)] text-bone/10 hover:text-bone transition-all duration-500 block tracking-tighter uppercase"
                style={{
                  transitionDelay: isOpen ? `${i * 80}ms` : '0ms',
                  transform: isOpen ? 'translateY(0)' : 'translateY(40px)',
                  opacity: isOpen ? 1 : 0,
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Corner Labels */}
        <div className="absolute bottom-8 left-8 font-mono text-[9px] text-ash tracking-widest">
          VOID PROTOCOL v3.7.1<br />
          ALL RIGHTS RESERVED // 2027
        </div>
        <div className="absolute bottom-8 right-8 font-mono text-[9px] text-ash tracking-widest text-right">
          LAT 35.6762<br />
          LNG 139.6503
        </div>
      </div>
    </>
  );
}
