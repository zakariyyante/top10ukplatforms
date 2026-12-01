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
  // Assumes URL ends with something like "clickid=" or "subid="
  return `${url}${gclid}`;
};

export default function BrandCard({ brand, gclid, index }: BrandCardProps) {
  const finalUrl = buildUrl(brand.url, gclid);

  const handleCardClick = () => {
    // Vercel Analytics
    track("Brand Click", { brand: brand.name });

    // Google Ads conversion tracking
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const win = window as any;
    if (typeof window !== "undefined" && win.gtag_report_conversion) {
      win.gtag_report_conversion(finalUrl);
    }

    // Open affiliate link
    window.open(finalUrl, "_blank");
  };

  const getRankBadge = (idx: number) => {
    if (idx === 0) return "bg-gold text-black";
    if (idx === 1) return "bg-slate-300 text-black";
    if (idx === 2) return "bg-amber-700 text-white";
    return null;
  };

  const rankBadge = getRankBadge(index);

  return (
    <div 
      onClick={handleCardClick}
      className="casino-card-bg casino-glow gold-shimmer relative rounded-xl overflow-hidden cursor-pointer group transition-all hover:scale-[1.02] flex flex-col md:flex-row p-4 gap-4"
    >
      {/* Rank Badge */}
      {rankBadge && (
        <div className={`absolute top-0 left-0 px-3 py-1 text-xs font-bold uppercase rounded-br-lg z-10 ${rankBadge}`}>
          {index === 0 ? "Gold" : index === 1 ? "Silver" : "Bronze"}
        </div>
      )}

      {/* LEFT col: logo + rating/stars */}
      <div className="flex flex-col items-center justify-center w-full md:w-1/3 space-y-2 border-b md:border-b-0 md:border-r border-violet-900/30 pb-4 md:pb-0 md:pr-4">
        <div className="relative w-24 h-24 md:w-32 md:h-32">
          <Image
            src={brand.logo}
            alt={`${brand.name} logo`}
            fill
            className="object-contain"
          />
        </div>
        <div className="flex flex-col items-center">
          <span className="text-3xl font-black text-white">{brand.rating.toFixed(1)}</span>
          <div className="flex text-gold">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className={`w-4 h-4 fill-current ${i < Math.floor(brand.rating / 2) ? "" : "opacity-30"}`} viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-xs text-slate-400 mt-1">{brand.votes} votes</span>
        </div>
      </div>

      {/* RIGHT col: bonus text + CTA button */}
      <div className="flex flex-col justify-center flex-1 space-y-4 py-2">
        <div className="text-center md:text-left">
          <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors">{brand.name}</h3>
          <p className="text-2xl font-black text-accent mt-2 leading-tight uppercase italic">{brand.bonus}</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button 
            className="w-full bg-gradient-to-r from-accent to-orange-600 text-white font-black uppercase py-4 px-8 rounded-lg shadow-lg hover:shadow-accent/50 transition-all text-lg"
          >
            Claim Offer
          </button>
        </div>
      </div>
      
      {/* Corner decoration */}
      <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-accent/20 rotate-45 pointer-events-none"></div>
    </div>
  );
}
