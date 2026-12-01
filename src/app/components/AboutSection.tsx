import React from 'react';
import Image from 'next/image';

export default function AboutSection() {
  const safetyLinks = [
    { name: "BeGambleAware.org", href: "https://www.begambleaware.org", logo: "/gambleaware.png" },
    { name: "GamStop", href: "https://www.gamstop.co.uk", logo: "/ibas.png" }, // Using IBAS or similar if GamStop logo not explicitly provided, but user asked for these specific ones
    { name: "GamCare", href: "https://www.gamcare.org.uk", logo: "/gamcare.png" }
  ];

  return (
    <section id="guide" className="py-24 bg-dark-navy">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black text-white text-center uppercase italic tracking-tighter">
            How We Rate <span className="logo-gradient-text">UK Platforms</span>
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-primary to-accent mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {/* Why Our Reviews Stand Out */}
          <div className="premium-card rounded-3xl p-10">
            <h3 className="text-3xl font-black text-white mb-8 flex items-center gap-4 uppercase italic">
              <span className="text-primary text-4xl">🛡️</span> Why We Are #1
            </h3>
            <ul className="space-y-6">
              {[
                "Strict verification of UKGC licensing and regulation",
                "Deep analysis of bonus terms and wagering requirements",
                "Unbiased assessment of UK-based customer support",
                "Comprehensive comparison of platform features"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4 text-slate-400 text-lg group">
                  <span className="text-accent font-black mt-1 group-hover:scale-125 transition-transform">❯</span>
                  <span className="group-hover:text-white transition-colors">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Responsible Gambling Section */}
          <div className="premium-card rounded-3xl p-10 border-accent/20">
            <h3 className="text-3xl font-black text-white mb-8 flex items-center gap-4 uppercase italic">
              <span className="relative w-10 h-10 shrink-0">
                <Image src="/18-plus-logo.svg" alt="18+" fill className="object-contain" />
              </span> Safe Gambling
            </h3>
            <p className="text-slate-400 mb-8 leading-relaxed text-lg italic">
              We advocate for <span className="text-white font-bold underline decoration-accent">responsible play</span>. Digital platforms should be enjoyed as entertainment, not as a primary source of income.
            </p>
            <div className="space-y-6">
              <div className="p-6 bg-black/60 rounded-2xl border border-white/5 royal-glow">
                <p className="text-white font-black mb-2 uppercase tracking-widest text-sm">24/7 UK Helpline</p>
                <p className="text-2xl text-accent font-black italic">0808 8020 133</p>
              </div>
              <div className="flex flex-wrap gap-8 pt-4">
                {safetyLinks.map((link) => (
                  <a 
                    key={link.name}
                    href={link.href} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex flex-col items-center gap-2 group transition-all"
                  >
                    <div className="relative w-24 h-8 opacity-60 group-hover:opacity-100 transition-opacity">
                      <Image 
                        src={link.logo} 
                        alt={link.name} 
                        fill 
                        className="object-contain grayscale group-hover:grayscale-0"
                      />
                    </div>
                    <span className="text-white/40 group-hover:text-primary font-black uppercase italic tracking-widest text-[10px] transition-colors underline decoration-white/5">
                      {link.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
