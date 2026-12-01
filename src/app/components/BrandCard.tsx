"use client";

import Image from "next/image";
import { track } from "@vercel/analytics/react";
import { Brand } from "../data/brands";

interface BrandCardProps {
  brand: Brand;
  gclid?: string;
  index: number;
}

export const buildUrl = (url: string, gclid?: string) => {
  if (!gclid) return url;
  return `${url}${gclid}`;
};

export default function BrandCard({ brand, gclid, index }: BrandCardProps) {
  const finalUrl = buildUrl(brand.url, gclid);

  const handleCardClick = () => {
    track("Brand Click", { brand: brand.name });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const win = window as any;
    if (typeof window !== "undefined" && win.gtag_report_conversion) {
      win.gtag_report_conversion(finalUrl);
    }

    window.open(finalUrl, "_blank");
  };

  const getRankStyle = (idx: number) => {
    if (idx === 0) return { 
      badge: "bg-accent text-white", 
      border: "border-accent/40 shadow-[0_0_20px_rgba(255,0,0,0.15)]",
      label: "ELITE PICK"
    };
    if (idx === 1) return { 
      badge: "bg-primary text-white", 
      border: "border-primary/40",
      label: "TOP RATED"
    };
    return { 
      badge: "bg-slate-800 text-slate-300", 
      border: "border-white/10",
      label: "FEATURED"
    };
  };

  const style = getRankStyle(index);

  return (
    <div 
      onClick={handleCardClick}
      className={`premium-card ${style.border} rounded-2xl p-5 flex flex-col md:flex-row gap-6 group`}
    >
      {/* Rank Badge - Crown Motif */}
      <div className={`absolute top-0 left-0 px-4 py-1.5 text-[10px] font-black uppercase italic tracking-[0.2em] rounded-br-xl z-10 flex items-center gap-2 ${style.badge}`}>
        {index === 0 && <span>👑</span>}
        {style.label}
      </div>

      {/* LEFT col: logo + rating */}
      <div className="flex flex-col items-center justify-center w-full md:w-1/3 pt-6 md:pt-2">
        <div className="relative w-28 h-28 md:w-36 md:h-36 bg-white/5 rounded-2xl p-4 group-hover:bg-white/10 transition-colors">
          <Image
            src={brand.logo}
            alt={`${brand.name} logo`}
            fill
            className="object-contain p-4"
          />
        </div>
        <div className="mt-4 flex flex-col items-center">
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-black text-white italic">{brand.rating.toFixed(1)}</span>
            <span className="text-xs text-slate-500 font-bold">/ 10</span>
          </div>
          <div className="flex gap-0.5 mt-1">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className={`w-3.5 h-3.5 fill-current ${i < Math.floor(brand.rating / 2) ? "text-gold" : "text-white/10"}`} viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT col: bonus + CTA */}
      <div className="flex flex-col justify-center flex-1 space-y-5 text-center md:text-left">
        <div>
          <h3 className="text-2xl font-black text-white uppercase italic tracking-tight group-hover:text-primary transition-colors">{brand.name}</h3>
          <div className="h-1 w-12 bg-accent mt-1 mx-auto md:mx-0"></div>
        </div>
        
        <p className="text-2xl md:text-3xl font-black text-white leading-tight uppercase italic drop-shadow-sm">
          {brand.bonus}
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button 
            className="w-full bg-gradient-to-r from-primary via-blue-700 to-primary bg-[length:200%_auto] hover:bg-right transition-all duration-500 text-white font-black uppercase italic py-4 px-10 rounded-xl shadow-[0_0_20px_rgba(0,51,255,0.3)] text-xl tracking-widest"
          >
            Claim Offer
          </button>
        </div>
      </div>
      
      {/* Corner decoration - UK Swoosh Style */}
      <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-gradient-to-br from-primary to-accent rotate-45 opacity-20 pointer-events-none group-hover:opacity-40 transition-opacity"></div>
    </div>
  );
}
