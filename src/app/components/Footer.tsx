import Link from "next/link";

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-black py-16 border-t border-violet-900/50">
      <div className="container mx-auto px-4">
        {/* Centered Logo */}
        <div className="flex flex-col items-center mb-12">
          <Link href="/" className="flex flex-col items-center gap-2 group">
            <div className="relative w-12 h-12">
              <svg viewBox="0 0 100 120" className="w-full h-full fill-accent">
                <path d="M50 0 L90 20 L90 70 C90 95 70 115 50 120 C30 115 10 95 10 70 L10 20 Z" />
                <path d="M50 25 L75 50 L50 55 L65 85 L30 50 L55 45 Z" fill="white" />
              </svg>
            </div>
            <div className="flex flex-col items-center leading-none">
              <div className="text-2xl font-black italic tracking-tighter">
                <span className="text-accent uppercase">Top 10</span>
                <span className="text-white ml-1">UK PLATFORMS</span>
              </div>
              <div className="text-xs text-slate-400 font-medium tracking-[0.3em] uppercase mt-1">
                top10ukplatforms.com
              </div>
            </div>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase mb-6 border-l-4 border-accent pl-3">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-slate-400 hover:text-accent transition-colors">Home</Link></li>
              <li><Link href="#brands" className="text-slate-400 hover:text-accent transition-colors">Best Brands</Link></li>
              <li><Link href="#guide" className="text-slate-400 hover:text-accent transition-colors">How We Rate</Link></li>
              <li><Link href="/about" className="text-slate-400 hover:text-accent transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold uppercase mb-6 border-l-4 border-accent pl-3">Legal</h4>
            <ul className="space-y-3">
              <li><Link href="/privacy" className="text-slate-400 hover:text-accent transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-slate-400 hover:text-accent transition-colors">Terms of Service</Link></li>
              <li><Link href="/contact" className="text-slate-400 hover:text-accent transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Disclaimer */}
          <div className="md:col-span-2">
            <h4 className="text-white font-bold uppercase mb-6 border-l-4 border-accent pl-3">Disclaimer</h4>
            <p className="text-xs text-slate-500 leading-relaxed italic">
              top10ukplatforms.com is an independent review site that receives advertising compensation from the companies that appear on the website. We do not provide financial advice. Our reviews are based on our own research and opinions. All brands listed are regulated by the UK Gambling Commission and other relevant UK authorities. Please play responsibly. 18+ only.
            </p>
          </div>
        </div>

        {/* Responsible Gambling Logos */}
        <div className="flex flex-wrap items-center justify-center gap-8 py-8 border-y border-violet-900/30 mb-8 opacity-60">
          <div className="bg-white/10 rounded px-3 py-1 text-white font-bold text-lg italic">18+</div>
          {/* Placeholder for logos */}
          <div className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">BeGambleAware.org</div>
          <div className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">GamStop</div>
          <div className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">GamCare</div>
        </div>

        {/* Copyright */}
        <div className="text-center text-slate-500 text-xs">
          © {currentYear} top10ukplatforms.com. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
