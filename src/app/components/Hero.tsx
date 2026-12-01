import React from 'react';

export default function Hero() {
  return (
    <section className="relative py-20 overflow-hidden felt-texture">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
        {/* Badge Pill */}
        <div className="inline-flex items-center gap-2 bg-violet-900/40 border border-violet-500/30 rounded-full px-4 py-2 mb-8 backdrop-blur-sm">
          <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
          <span className="text-xs md:text-sm font-bold text-white tracking-wide uppercase">
            UK&apos;s Premier Digital Platforms Review Hub 2026
          </span>
        </div>

        {/* H1 */}
        <h1 className="text-4xl md:text-7xl font-black text-white mb-6 tracking-tight leading-tight">
          Find UK&apos;s Best <span className="gold-text italic">Digital Platforms</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-slate-300 max-w-2xl mb-12 font-medium">
          Expert-reviewed, exclusive bonuses, and rapid payouts. We compare the top-rated platforms in the UK to help you choose the right one.
        </p>

        {/* Trust Badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
          {[
            { label: "Licensed", icon: "🛡️", desc: "Fully UK Regulated" },
            { label: "Expert Approved", icon: "⭐", desc: "Independently Tested" },
            { label: "Quick Withdrawals", icon: "⚡", desc: "Fast Payout Options" }
          ].map((badge, idx) => (
            <div key={idx} className="bg-card-bg/60 border border-violet-900/30 rounded-2xl p-6 flex flex-col items-center backdrop-blur-sm group hover:border-accent/50 transition-colors">
              <span className="text-3xl mb-3 group-hover:scale-110 transition-transform">{badge.icon}</span>
              <h4 className="text-white font-bold uppercase tracking-wider">{badge.label}</h4>
              <p className="text-xs text-slate-400 mt-1">{badge.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
