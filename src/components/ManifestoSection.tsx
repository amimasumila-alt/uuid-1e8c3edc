import { useRef } from 'react';

export default function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section id="manifesto" ref={sectionRef} className="relative py-32 md:py-48 px-6 md:px-10 overflow-hidden">
      {/* Giant background text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">
        <span className="font-display font-extrabold text-[clamp(10rem,30vw,25rem)] text-stroke opacity-[0.02] tracking-tighter whitespace-nowrap">
          CORRUPT
        </span>
      </div>
      
      {/* Section Label */}
      <div className="flex items-center gap-4 mb-16 md:mb-24">
        <span className="font-mono text-[10px] tracking-[0.4em] text-blood">01</span>
        <div className="flex-1 h-[1px] bg-gradient-to-r from-blood/30 to-transparent" />
        <span className="font-mono text-[10px] tracking-[0.3em] text-ash uppercase">MANIFESTO</span>
      </div>

      {/* Big Statement */}
      <div className="max-w-6xl mx-auto mb-20">
        <h2 className="font-display font-extrabold text-[clamp(2.5rem,6vw,6rem)] leading-[0.9] tracking-tight text-bone">
          WE DO NOT CREATE.
          <br />
          <span className="text-stroke-blood">WE CORRUPT.</span>
          <br />
          <span className="text-ash">THE SIGNAL IS THE MESSAGE.</span>
        </h2>
      </div>

      {/* Manifesto Text */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
        <div>
          <p className="font-mono text-xs leading-[2] text-ash/70">
            <span className="text-blood font-bold">001</span> — We reject the aesthetics of comfort. Every pixel is a weapon. Every interaction is a confrontation.
          </p>
          <p className="mt-6 font-mono text-xs leading-[2] text-ash/70">
            <span className="text-blood font-bold">002</span> — Beauty is a cage. We build the key out of broken glass and corrupted data streams.
          </p>
        </div>
        <div>
          <p className="font-mono text-xs leading-[2] text-ash/70">
            <span className="text-blood font-bold">003</span> — The digital landscape has become sedated. We inject adrenaline into the code, paranoia into the interface, dread into the whitespace.
          </p>
          <p className="mt-6 font-mono text-xs leading-[2] text-ash/70">
            <span className="text-blood font-bold">004</span> — You are not a user. You are a witness. And what you see here cannot be unseen.
          </p>
        </div>
      </div>

      {/* Quote */}
      <div className="mt-24 md:mt-40 max-w-4xl mx-auto text-center">
        <blockquote className="font-display text-[clamp(1.5rem,3.5vw,3rem)] font-bold leading-tight text-bone/90">
          "In a world of infinite scroll,
          <span className="text-blood"> we are the error page that makes you stop.</span>"
        </blockquote>
        <cite className="mt-6 block font-mono text-[10px] text-ash tracking-[0.4em] uppercase not-italic">
          — VOID PROTOCOL CHARTER, ARTICLE 1
        </cite>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/2 left-4 md:left-12 w-[1px] h-40 bg-gradient-to-b from-transparent via-blood/20 to-transparent hidden md:block" />
      <div className="absolute top-1/2 right-4 md:right-12 w-[1px] h-40 bg-gradient-to-b from-transparent via-toxic/10 to-transparent hidden md:block" />
    </section>
  );
}
