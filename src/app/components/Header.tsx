"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-violet-900/30">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative w-10 h-10">
             <svg viewBox="0 0 100 120" className="w-full h-full fill-accent drop-shadow-[0_0_8px_rgba(249,115,22,0.5)]">
               <path d="M50 0 L90 20 L90 70 C90 95 70 115 50 120 C30 115 10 95 10 70 L10 20 Z" />
               <path d="M50 25 L75 50 L50 55 L65 85 L30 50 L55 45 Z" fill="white" />
             </svg>
          </div>
          <div className="flex flex-col leading-none">
            <div className="text-xl font-black italic tracking-tighter">
              <span className="text-accent uppercase">Top 10</span>
              <span className="text-white ml-1">UK PLATFORMS</span>
            </div>
            <div className="text-[10px] text-slate-400 font-medium tracking-[0.2em] uppercase">
              top10ukplatforms.com
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-bold text-white hover:text-accent transition-colors">Home</Link>
          <Link href="#brands" className="text-sm font-bold text-white hover:text-accent transition-colors">Brands</Link>
          <Link href="#guide" className="text-sm font-bold text-white hover:text-accent transition-colors">Guide</Link>
          <Link href="/about" className="text-sm font-bold text-white hover:text-accent transition-colors">About Us</Link>
          <Link href="/contact" className="text-sm font-bold text-white hover:text-accent transition-colors">Contact Us</Link>
        </nav>

        {/* Mobile Hamburger */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-card-bg border-b border-violet-900/50 p-4">
          <nav className="flex flex-col gap-4">
            <Link href="/" onClick={() => setIsOpen(false)} className="text-lg font-bold text-white">Home</Link>
            <Link href="#brands" onClick={() => setIsOpen(false)} className="text-lg font-bold text-white">Brands</Link>
            <Link href="#guide" onClick={() => setIsOpen(false)} className="text-lg font-bold text-white">Guide</Link>
            <Link href="/about" onClick={() => setIsOpen(false)} className="text-lg font-bold text-white">About Us</Link>
            <Link href="/contact" onClick={() => setIsOpen(false)} className="text-lg font-bold text-white">Contact Us</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
