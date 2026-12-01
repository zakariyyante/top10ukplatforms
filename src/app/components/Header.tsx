"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-black/90 backdrop-blur-md border-b border-blue-900/30">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative w-48 h-12 md:w-56 md:h-14">
            <Image 
              src="/logox.png" 
              alt="Top 10 UK Platforms Logo" 
              fill 
              className="object-contain"
              priority
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          <Link href="/" className="text-sm font-bold text-white hover:text-primary transition-colors uppercase tracking-wider">Home</Link>
          <Link href="#brands" className="text-sm font-bold text-white hover:text-primary transition-colors uppercase tracking-wider">Brands</Link>
          <Link href="#guide" className="text-sm font-bold text-white hover:text-primary transition-colors uppercase tracking-wider">Guide</Link>
          <Link href="/about" className="text-sm font-bold text-white hover:text-primary transition-colors uppercase tracking-wider">About Us</Link>
          <Link href="/contact" className="text-sm font-bold text-white hover:text-primary transition-colors uppercase tracking-wider">Contact Us</Link>
        </nav>

        {/* Mobile Hamburger */}
        <button 
          className="lg:hidden text-white p-2"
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
        <div className="lg:hidden bg-dark-navy border-b border-blue-900/50 p-4">
          <nav className="flex flex-col gap-4">
            <Link href="/" onClick={() => setIsOpen(false)} className="text-lg font-bold text-white uppercase tracking-wider">Home</Link>
            <Link href="#brands" onClick={() => setIsOpen(false)} className="text-lg font-bold text-white uppercase tracking-wider">Brands</Link>
            <Link href="#guide" onClick={() => setIsOpen(false)} className="text-lg font-bold text-white uppercase tracking-wider">Guide</Link>
            <Link href="/about" onClick={() => setIsOpen(false)} className="text-lg font-bold text-white uppercase tracking-wider">About Us</Link>
            <Link href="/contact" onClick={() => setIsOpen(false)} className="text-lg font-bold text-white uppercase tracking-wider">Contact Us</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
