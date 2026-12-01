import React from 'react';

export default function DisclaimerBar() {
  return (
    <div className="mt-12 mb-8">
      <div className="bg-black border border-accent/60 rounded-xl px-4 py-4 md:px-6 flex flex-col md:flex-row items-center gap-4 text-center md:text-left shadow-[0_0_15px_rgba(255,0,0,0.1)]">
        {/* Warning Icon */}
        <div className="flex-shrink-0">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L1 21H23L12 2Z" stroke="#ff0000" stroke-width="2" stroke-linejoin="round"/>
            <rect x="11" y="9" width="2" height="6" fill="#ff0000"/>
            <circle cx="12" cy="17" r="1.5" fill="#ff0000"/>
          </svg>
        </div>
        
        {/* Disclaimer Text */}
        <p className="text-sm md:text-base text-white leading-relaxed">
          <span className="font-black uppercase italic text-accent mr-1">For adults 18+ only.</span>
          Gambling can be addictive, please play responsibly. For support visit{" "}
          <a href="https://www.begambleaware.org" target="_blank" rel="noopener noreferrer" className="text-accent underline hover:text-white transition-colors font-bold">
            BeGambleAware.org
          </a>{" "}
          or call the National Gambling Helpline on <span className="font-black text-accent">0808 8020 133</span>. 
          Regulated by the <span className="font-black">UK Gambling Commission (UKGC)</span>.
        </p>
      </div>
    </div>
  );
}
