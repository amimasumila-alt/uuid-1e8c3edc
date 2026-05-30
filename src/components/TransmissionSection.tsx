import { useState } from 'react';

export default function TransmissionSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section id="transmission" className="relative py-32 md:py-48 px-6 md:px-10">
      {/* Section Label */}
      <div className="flex items-center gap-4 mb-16 md:mb-24">
        <span className="font-mono text-[10px] tracking-[0.4em] text-blood">05</span>
        <div className="flex-1 h-[1px] bg-gradient-to-r from-blood/30 to-transparent" />
        <span className="font-mono text-[10px] tracking-[0.3em] text-ash uppercase">TRANSMISSION</span>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Big Heading */}
        <div className="mb-16">
          <h2 className="font-display font-extrabold text-[clamp(2rem,5vw,4.5rem)] leading-[0.9] tracking-tight text-bone">
            JOIN THE
            <br />
            <span className="text-gradient-toxic">FREQUENCY</span>
          </h2>
          <p className="mt-6 font-mono text-[10px] text-ash/60 tracking-widest max-w-md leading-relaxed">
            RECEIVE TRANSMISSIONS. SIGNAL UPDATES. UNAUTHORIZED ART.
            <br />
            NO SPAM. ONLY SIGNAL.
          </p>
        </div>

        {/* Email Form */}
        <form onSubmit={handleSubmit} className="relative mb-12">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <input
                data-hover
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="YOUR@FREQUENCY.NODE"
                required
                className="w-full bg-transparent border border-white/10 px-6 py-4 font-mono text-xs tracking-widest text-bone placeholder-ash/30 focus:outline-none focus:border-blood/50 transition-colors duration-300"
              />
              <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-blood/50 to-transparent scale-x-0 focus-within:scale-x-100 transition-transform duration-500 origin-left" />
            </div>
            <button
              data-hover
              type="submit"
              className="group relative px-8 py-4 font-mono text-[10px] tracking-[0.4em] bg-blood text-void font-bold uppercase hover:bg-toxic transition-colors duration-300 overflow-hidden"
            >
              <span className="relative z-10">TRANSMIT</span>
              <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
          </div>

          {/* Success message */}
          {submitted && (
            <div className="mt-4 font-mono text-[10px] text-toxic tracking-widest animate-pulse">
              ✓ SIGNAL RECEIVED // WELCOME TO THE VOID
            </div>
          )}
        </form>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-white/5">
          {[
            { label: 'SIGNALS SENT', value: '4,729' },
            { label: 'NODES ACTIVE', value: '127' },
            { label: 'SECTORS', value: '13' },
            { label: 'UPTIME', value: '99.97%' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-display font-extrabold text-2xl md:text-3xl text-bone tracking-tight">
                {stat.value}
              </div>
              <div className="mt-1 font-mono text-[8px] tracking-[0.3em] text-ash/40 uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
