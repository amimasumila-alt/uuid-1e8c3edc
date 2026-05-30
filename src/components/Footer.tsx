import Marquee from './Marquee';

export default function Footer() {
  const marqueeText = (
    <>
      <span className="font-display font-extrabold text-[clamp(4rem,12vw,10rem)] text-stroke leading-none tracking-tighter">
        VOID PROTOCOL
      </span>
      <span className="text-[clamp(4rem,12vw,10rem)] text-blood leading-none">⬡</span>
      <span className="font-display font-extrabold text-[clamp(4rem,12vw,10rem)] text-stroke leading-none tracking-tighter">
        VOID PROTOCOL
      </span>
      <span className="text-[clamp(4rem,12vw,10rem)] text-blood leading-none">⬡</span>
    </>
  );

  return (
    <footer className="relative bg-void overflow-hidden">
      {/* Marquee */}
      <div className="py-12 md:py-20">
        <Marquee>{marqueeText}</Marquee>
      </div>

      {/* Brutal Divider */}
      <div className="px-6 md:px-10">
        <hr className="brutal-hr" />
      </div>

      {/* Footer Content */}
      <div className="px-6 md:px-10 py-16 md:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
            {/* Left Column - Brand */}
            <div className="md:col-span-5">
              <div className="font-display font-extrabold text-3xl md:text-4xl tracking-tight text-bone mb-4">
                VOID<span className="text-blood">.</span>
              </div>
              <p className="font-mono text-[10px] text-ash/50 leading-[2] max-w-sm">
                An underground digital art collective operating at the intersection
                of technology, aesthetics, and controlled destruction.
                <br /><br />
                We exist to remind the internet what adrenaline feels like.
              </p>
            </div>

            {/* Middle Columns - Navigation */}
            <div className="md:col-span-3 md:col-start-7">
              <h4 className="font-mono text-[9px] tracking-[0.4em] text-ash/40 uppercase mb-6">Navigation</h4>
              <ul className="space-y-3">
                {['Manifesto', 'Works', 'Signal Break', 'Collective', 'Transmission'].map((item) => (
                  <li key={item}>
                    <a data-hover href={`#${item.toLowerCase().replace(' ', '-')}`} className="font-mono text-[10px] text-ash/60 tracking-widest hover:text-blood transition-colors duration-300 uppercase">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column - Connect */}
            <div className="md:col-span-3">
              <h4 className="font-mono text-[9px] tracking-[0.4em] text-ash/40 uppercase mb-6">Frequency</h4>
              <ul className="space-y-3">
                {['X / TWITTER', 'INSTAGRAM', 'GITHUB', 'DISCORD', 'SOUNDCLOUD'].map((item) => (
                  <li key={item}>
                    <a data-hover href="#" className="font-mono text-[10px] text-ash/60 tracking-widest hover:text-toxic transition-colors duration-300">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-16 md:mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="font-mono text-[8px] text-ash/30 tracking-widest">
              © 2027 VOID PROTOCOL // ALL TRANSMISSIONS RESERVED
            </div>
            <div className="font-mono text-[8px] text-ash/30 tracking-widest">
              BUILT WITH PARANOIA AND BAD DECISIONS
            </div>
            <div className="font-mono text-[8px] text-ash/30 tracking-widest">
              v3.7.1 // SECTOR-7
            </div>
          </div>
        </div>
      </div>

      {/* Huge Background Text */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none overflow-hidden opacity-[0.015]">
        <div className="font-display font-extrabold text-[clamp(15rem,30vw,40rem)] text-bone leading-none tracking-tighter whitespace-nowrap text-center">
          VOID
        </div>
      </div>
    </footer>
  );
}
