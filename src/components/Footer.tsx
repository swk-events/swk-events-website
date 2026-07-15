'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  if (isAdmin) return null;

  return (
    <footer className="bg-black text-white/50 py-16 sm:py-20 font-sans text-xs border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
        
        {/* Logo & Legal */}
        <div className="flex flex-col items-center md:items-start space-y-3">
          <span className="flex items-center gap-3">
            <img
              src="/swk-icon-white.png"
              alt="SwK Event Planner"
              className="h-9 w-auto object-contain"
            />
            <span className="font-sans text-[9px] tracking-[0.35em] text-white/80 uppercase font-medium">
              Event Planner
            </span>
          </span>
          <span className="block tracking-[0.1em] font-light">
            &copy; {new Date().getFullYear()} SwK Event Planner. All rights reserved.
          </span>
        </div>

        {/* Nav links */}
        <div className="flex flex-wrap justify-center gap-8 tracking-widest uppercase text-[10px] text-white/70">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <Link href="/about" className="hover:text-white transition-colors">Philosophy</Link>
          <Link href="/events" className="hover:text-white transition-colors">Offerings</Link>
          <Link href="/gallery" className="hover:text-white transition-colors">Gallery</Link>
          <Link href="/reviews" className="hover:text-white transition-colors">Testimonials</Link>
          <Link href="/contact" className="hover:text-white transition-colors">Inquire</Link>
        </div>

        {/* Console shortcut */}
        <div className="text-center md:text-right text-[9px] tracking-[0.15em]">
          <Link href="/admin" className="text-white/20 hover:text-white transition-colors uppercase">
            CONSOLE
          </Link>
        </div>
      </div>
    </footer>
  );
}
