import React from 'react';

export default function DisclaimerBar() {
  return (
    <div className="bg-red-950/20 border-y border-red-900/30 py-4 mt-12">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-4 text-center">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white font-bold text-xs">18+</span>
          <span className="text-white font-black uppercase tracking-wider text-sm">For adults 18+ only.</span>
        </div>
        <p className="text-xs text-slate-400 max-w-3xl leading-snug">
          Gambling involves risk. Please be advised that we may receive commissions for brands featured on this page. 
          For support and advice on responsible gambling, visit <a href="https://www.begambleaware.org" className="text-red-400 hover:underline">BeGambleAware.org</a>. 
          Regulated by the UK Gambling Commission. Helpline: 0808 8020 133.
        </p>
      </div>
    </div>
  );
}
