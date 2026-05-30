import { useState } from 'react';

const members = [
  { name: 'KIRA_ZX', role: 'CREATIVE DIRECTOR', origin: 'TOKYO // SECTOR-4', status: 'ONLINE', glitch: 'KIRA_ZX' },
  { name: 'NULL_SHA', role: 'LEAD DEVELOPER', origin: 'BERLIN // SECTOR-9', status: 'ENCRYPTED', glitch: 'NULL_SHA' },
  { name: 'VOID_WALK', role: 'SOUND ARCHITECT', origin: 'LONDON // SECTOR-2', status: 'TRANSMITTING', glitch: 'VOID_WALK' },
  { name: 'DARK_MTRX', role: 'VISUAL ENGINEER', origin: 'NYC // SECTOR-7', status: 'OFFLINE', glitch: 'DARK_MTRX' },
];

export default function CollectiveSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="collective" className="relative py-32 md:py-48 px-6 md:px-10">
      {/* Section Label */}
      <div className="flex items-center gap-4 mb-16 md:mb-24">
        <span className="font-mono text-[10px] tracking-[0.4em] text-electric">04</span>
        <div className="flex-1 h-[1px] bg-gradient-to-r from-electric/30 to-transparent" />
        <span className="font-mono text-[10px] tracking-[0.3em] text-ash uppercase">COLLECTIVE</span>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Intro */}
        <p className="font-mono text-[10px] text-ash/50 tracking-widest max-w-lg mb-16">
          THE ARCHITECTS OF UNCOMFORT. EACH MEMBER OPERATES IN A DIFFERENT SECTOR, 
          TRANSMITTING FRAGMENTS OF DIGITAL CHAOS.
        </p>

        {/* Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/[0.03]">
          {members.map((member, i) => (
            <div
              key={member.name}
              data-hover
              onMouseEnter={() => setHoveredId(member.name)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative bg-void p-8 md:p-12 transition-all duration-500"
            >
              {/* Corner accent */}
              <div
                className="absolute top-0 right-0 w-12 h-12 border-r border-t transition-all duration-500"
                style={{
                  borderColor: hoveredId === member.name ? '#ff0033' : 'rgba(255,255,255,0.03)',
                }}
              />

              {/* Member Number */}
              <span className="font-mono text-[9px] text-ash/30 tracking-widest block mb-6">
                MEMBER_{String(i + 1).padStart(2, '0')}
              </span>

              {/* Name */}
              <h3
                className="font-display font-extrabold text-2xl md:text-3xl tracking-tight mb-2 transition-colors duration-500 glitch-text"
                data-text={member.glitch}
                style={{ color: hoveredId === member.name ? '#ff0033' : '#e8e4dd' }}
              >
                {member.name}
              </h3>

              {/* Role */}
              <p className="font-mono text-[10px] tracking-[0.3em] text-toxic/80 uppercase mb-4">
                {member.role}
              </p>

              {/* Origin */}
              <p className="font-mono text-[9px] text-ash/40 tracking-widest mb-6">
                {member.origin}
              </p>

              {/* Status Indicator */}
              <div className="flex items-center gap-2">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    member.status === 'ONLINE' ? 'bg-toxic animate-pulse' :
                    member.status === 'TRANSMITTING' ? 'bg-electric animate-pulse' :
                    member.status === 'ENCRYPTED' ? 'bg-blood/60' :
                    'bg-ash/30'
                  }`}
                />
                <span className="font-mono text-[8px] tracking-[0.4em] text-ash/40 uppercase">
                  {member.status}
                </span>
              </div>

              {/* Hover reveal */}
              <div className={`absolute bottom-0 left-0 right-0 h-0 overflow-hidden transition-all duration-500 bg-gradient-to-t from-void to-transparent ${
                hoveredId === member.name ? 'h-full opacity-100' : 'opacity-0'
              }`}>
                <div className="absolute inset-0 flex items-end p-8 md:p-12">
                  <p className="font-mono text-[9px] text-ash/60 tracking-wider">
                    ████████████████████<br />
                    SIGNAL STRENGTH: {Math.floor(Math.random() * 40 + 60)}%<br />
                    ENCRYPTION: AES-4096<br />
                    NODE: ACTIVE
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
