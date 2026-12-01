"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { Brand } from "../data/brands";
import BrandCard from "./BrandCard";
import Header from "./Header";
import Footer from "./Footer";
import DisclaimerBar from "./DisclaimerBar";

interface MobileModalProps {
  brands: Brand[];
}

export default function MobileModal({ brands }: MobileModalProps) {
  const searchParams = useSearchParams();
  const gclid = searchParams.get("gclid");
  const mobileBrands = brands.filter((b) => b.isMobile);
  const [isOpen, setIsOpen] = useState(!!(gclid && mobileBrands.length > 0));

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  const closeModal = () => {
    setIsOpen(false);
    document.body.style.overflow = 'auto';
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black overflow-y-auto">
      <div className="relative min-h-screen flex flex-col">
        {/* Close button */}
        <button 
          onClick={closeModal}
          className="absolute top-4 right-4 z-[110] bg-accent/20 hover:bg-accent/40 text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <Header />
        
        <main className="flex-grow container mx-auto px-4 py-8">
          <div className="text-center mb-8 flex flex-col items-center">
            <div className="relative w-12 h-12 mb-4">
              <Image src="/18-plus-logo.svg" alt="18+" fill className="object-contain" />
            </div>
            <div className="inline-block bg-primary px-4 py-1 rounded-full text-white text-xs font-bold uppercase mb-4">
              Exclusive Mobile Offers
            </div>
            <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter">
              Best Mobile <span className="text-accent">Platforms</span>
            </h2>
            <p className="text-slate-400 text-sm mt-2 italic">Special offers for mobile users</p>
          </div>

          <div className="grid grid-cols-1 gap-6 mb-8">
            {mobileBrands.map((brand, idx) => (
              <BrandCard key={brand.id} brand={brand} gclid={gclid || undefined} index={idx} />
            ))}
          </div>

          <DisclaimerBar />
        </main>

        <Footer />
      </div>
    </div>
  );
}
