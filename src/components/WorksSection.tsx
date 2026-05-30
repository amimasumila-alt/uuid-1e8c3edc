import { useState, useRef } from 'react';

const works = [
  {
    title: 'NEURAL DECAY',
    year: '2027',
    type: 'INTERACTIVE EXPERIENCE',
    status: 'ACTIVE',
    desc: 'A browser-based descent into corrupted neural networks. Each session generates unique patterns of digital entropy.',
    color: '#ff0033',
  },
  {
    title: 'SIGNAL EATER',
    year: '2027',
    type: 'WEBGL INSTALLATION',
    status: 'CLASSIFIED',
    desc: 'Real-time audio visualization that feeds on ambient sound, transforming noise into beautiful destruction.',
    color: '#39ff14',
  },
  {
    title: 'GHOST PROTOCOL',
    year: '2026',
    type: 'GENERATIVE ART SERIES',
    status: 'ARCHIVED',
    desc: '365 algorithmically generated portraits of digital ghosts — faces that never existed but haunt every server.',
    color: '#00f0ff',
  },
  {
    title: 'ERROR STATE',
    year: '2026',
    type: 'BROKEN WEBSITE',
    status: 'PERMANENT',
    desc: 'A website that intentionally breaks itself. Every click, every scroll corrupts the layout further.',
    color: '#ff0033',
  },
  {
    title: 'BLOOD TYPE',
    year: '2027',
    type: 'AI COLLABORATION',
    status: 'DEVELOPING',
    desc: 'Training AI models on the concept of discomfort. The results are disturbingly beautiful.',
    color: '#39ff14',
  },
  {
    title: 'NULL POINTER',
    year: '2026',
    type: 'SOUNDSCAPE',
    status: 'TRANSMITTING',
    desc: 'An ambient soundscape that exists between radio frequencies. Available only through this interface.',
    color: '#00f0ff',
  },
];

export default function WorksSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  return (
    <section id="works" className="relative py-32 md:py-48 px-6 md:px-10 overflow-hidden">
      {/* Giant background text */}
      <div className="absolute top-0 right-0 translate-x-1/3 -translate-y-1/4 pointer-events-none select-none">
        <span className="font-display font-extrabold text-[clamp(8rem,25vw,20rem)] text-stroke-blood opacity-[0.03] tracking-tighter">
          WORKS
        </span>
      </div>
      
      {/* Section Label */}
      <div className="flex items-center gap-4 mb-16 md:mb-24">
        <span className="font-mono text-[10px] tracking-[0.4em] text-toxic">02</span>
        <div className="flex-1 h-[1px] bg-gradient-to-r from-toxic/30 to-transparent" />
        <span className="font-mono text-[10px] tracking-[0.3em] text-ash uppercase">WORKS</span>
      </div>

      {/* Works Grid */}
      <div className="max-w-7xl mx-auto space-y-px">
        {works.map((work, i) => (
          <div
            key={work.title}
            ref={(el) => { refs.current[i] = el; }}
            data-hover
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
            className={`group relative py-8 md:py-12 border-b border-white/5 transition-all duration-500 ${
              hoveredIndex === i ? 'bg-white/[0.02]' : ''
            }`}
          >
            {/* Hover Line */}
            <div
              className="absolute left-0 top-0 bottom-0 w-0 bg-gradient-to-r transition-all duration-500"
              style={{
                width: hoveredIndex === i ? '3px' : '0px',
                background: `linear-gradient(to bottom, ${work.color}, transparent)`,
              }}
            />

            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 pl-6 md:pl-8">
              {/* Number */}
              <span className="font-mono text-[10px] text-ash/40 w-8">{String(i + 1).padStart(2, '0')}</span>

              {/* Title */}
              <h3 className="font-display font-bold text-[clamp(1.5rem,4vw,3.5rem)] tracking-tight text-bone group-hover:text-gradient-toxic transition-all duration-500 min-w-[200px]">
                {work.title}
              </h3>

              {/* Year */}
              <span className="font-mono text-[10px] tracking-widest text-ash/60 hidden md:block">
                {work.year}
              </span>

              {/* Type */}
              <span className="font-mono text-[9px] tracking-[0.3em] text-ash/40 hidden lg:block uppercase">
                {work.type}
              </span>

              {/* Description (visible on hover) */}
              <p className="font-mono text-[10px] text-ash/50 max-w-sm hidden md:block opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {work.desc}
              </p>

              {/* Status */}
              <div className="ml-auto flex items-center gap-2">
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ backgroundColor: work.color }}
                />
                <span className="font-mono text-[9px] tracking-[0.3em] text-ash/40 uppercase hidden md:block">
                  {work.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile descriptions - shown below the grid on small screens */}
      <div className="mt-12 md:hidden max-w-2xl mx-auto">
        {works.map((work, i) => (
          <div key={i} className="mb-6 pb-6 border-b border-white/5">
            <p className="font-mono text-[10px] text-ash/60 leading-relaxed">{work.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
