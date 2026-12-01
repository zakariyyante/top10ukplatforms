import React from 'react';

export default function AboutSection() {
  return (
    <section id="guide" className="py-20 bg-card-bg/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-black text-white text-center mb-16 uppercase italic tracking-tight">
          How We Rate <span className="text-accent">Digital Platforms</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Why Our Reviews Stand Out */}
          <div className="bg-card-bg border border-violet-900/50 rounded-2xl p-8 casino-glow">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-accent">🛡️</span> Why Our Reviews Stand Out
            </h3>
            <ul className="space-y-4">
              {[
                "Strict verification of licensing and regulation",
                "Real-user testing of deposit and withdrawal speeds",
                "Deep analysis of bonus terms and wagering requirements",
                "Unbiased assessment of customer support quality",
                "Comprehensive comparison of platform features"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-300">
                  <span className="text-accent font-bold">♠</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Responsible Gambling Section */}
          <div className="bg-card-bg border border-violet-900/50 rounded-2xl p-8 casino-glow">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-accent">🔞</span> Responsible Gambling
            </h3>
            <p className="text-slate-300 mb-6 leading-relaxed">
              We are committed to supporting responsible gambling initiatives. Gambling should be fun and entertaining, but it can also be addictive. Please gamble responsibly and only bet what you can afford to lose.
            </p>
            <div className="space-y-4">
              <div className="p-4 bg-black/40 rounded-lg border border-red-900/30">
                <p className="text-white font-bold mb-2">Need Help?</p>
                <p className="text-sm text-slate-400">
                  National Gambling Helpline: <span className="text-accent font-bold">0808 8020 133</span>
                </p>
              </div>
              <div className="flex flex-wrap gap-4 pt-2">
                <a href="https://www.begambleaware.org" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-bold text-sm">BeGambleAware.org</a>
                <a href="https://www.gamstop.co.uk" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-bold text-sm">GamStop</a>
                <a href="https://www.gamcare.org.uk" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-bold text-sm">GamCare</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
