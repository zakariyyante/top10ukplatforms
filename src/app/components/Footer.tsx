import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const currentYear = 2026;

  const responsibleLogos = [
    { src: "/gambleaware.png", alt: "GambleAware", href: "https://www.gambleaware.org/" },
    { src: "/gamcare.png", alt: "GamCare", href: "https://www.gamcare.org.uk/" },
    { src: "/gambling-therapy.png", alt: "Gambling Therapy", href: "https://www.gamblingtherapy.org/" },
    { src: "/gambling-commission.png", alt: "UK Gambling Commission", href: "https://www.gamblingcommission.gov.uk/" },
    { src: "/ibas.png", alt: "IBAS", href: "https://www.ibas-uk.com/" },
    { src: "/gbga.png", alt: "GBGA", href: "https://www.gbga.gi/" },
    { src: "/gibraltar.png", alt: "Gibraltar Remote Gambling", href: "https://www.gibraltar.gov.gi/new/remote-gambling" },
  ];

  return (
    <footer className="bg-black py-16 border-t border-blue-900/50">
      <div className="container mx-auto px-4">
        {/* Centered Logo */}
        <div className="flex flex-col items-center mb-12">
          <Link href="/" className="flex flex-col items-center gap-2 group">
            <div className="relative w-64 h-16">
              <Image 
                src="/logox.png" 
                alt="Top 10 UK Platforms Logo" 
                fill 
                className="object-contain"
              />
            </div>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase mb-6 border-l-4 border-accent pl-3">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-slate-400 hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="#brands" className="text-slate-400 hover:text-primary transition-colors">Best Brands</Link></li>
              <li><Link href="#guide" className="text-slate-400 hover:text-primary transition-colors">How We Rate</Link></li>
              <li><Link href="/about" className="text-slate-400 hover:text-primary transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold uppercase mb-6 border-l-4 border-accent pl-3">Legal</h4>
            <ul className="space-y-3">
              <li><Link href="/privacy" className="text-slate-400 hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-slate-400 hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="/contact" className="text-slate-400 hover:text-primary transition-colors">Contact Us</Link></li>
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
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 py-10 border-y border-blue-900/30 mb-8 opacity-70 transition-opacity hover:opacity-100">
          <div className="relative h-10 w-10 shrink-0">
            <Image
              src="/18-plus-logo.svg"
              alt="18+"
              fill
              className="object-contain"
            />
          </div>
          {responsibleLogos.map((logo) => (
            <a 
              key={logo.alt} 
              href={logo.href} 
              target="_blank" 
              rel="noopener noreferrer"
              className="relative h-8 md:h-10 w-24 md:w-32 transition-transform hover:scale-105"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                fill
                className="object-contain grayscale hover:grayscale-0 transition-all"
              />
            </a>
          ))}
        </div>

        {/* Copyright */}
        <div className="text-center text-slate-500 text-xs">
          © {currentYear} top10ukplatforms.com. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
