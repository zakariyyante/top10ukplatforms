import React from 'react';

export default function Hero() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-black">
      {/* Dynamic Background Elements - UK Motif */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[linear-gradient(45deg,transparent_48%,#ff0000_49%,#ff0000_51%,transparent_52%),linear-gradient(-45deg,transparent_48%,#0033ff_49%,#0033ff_51%,transparent_52%)]"></div>
      </div>
      
      {/* Royal Glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-1/2 right-1/4 translate-y-1/2 w-[500px] h-[500px] bg-accent/15 rounded-full blur-[150px] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
        {/* Badge Pill with Crown Symbol */}
        <div className="inline-flex items-center gap-3 bg-blue-950/30 border border-blue-500/20 rounded-full px-5 py-2.5 mb-10 backdrop-blur-md royal-glow">
          <span className="text-xl">👑</span>
          <span className="text-xs md:text-sm font-black text-white tracking-widest uppercase italic">
            UK&apos;s Elite Digital Platforms 2026
          </span>
        </div>

        {/* H1 with Logo Aesthetic */}
        <h1 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-[0.9] uppercase italic">
          <span className="block mb-2">Find The Best</span>
          <span className="logo-gradient-text px-2">UK Platforms</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mb-16 font-light italic leading-relaxed">
          Expert-curated, licensed, and <span className="text-white font-bold">strictly vetted</span> for the UK market.
        </p>

        {/* Trust Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-3xl">
          {[
            { label: "Licensed", icon: "🛡️", desc: "Full UKGC Compliance" },
            { label: "Expert Approved", icon: "💎", desc: "Rigorous 24-Point Test" }
          ].map((badge, idx) => (
            <div key={idx} className="premium-card rounded-3xl p-8 flex flex-col items-center group">
              <span className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-500">{badge.icon}</span>
              <h4 className="text-white text-xl font-black uppercase italic tracking-widest">{badge.label}</h4>
              <p className="text-sm text-slate-500 mt-2 font-medium">{badge.desc}</p>
              
              {/* Swoosh decoration in card */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
