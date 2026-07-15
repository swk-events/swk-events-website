'use client';

import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';

/**
 * Floating WhatsApp button that appears after the user scrolls past the hero.
 */
export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <a
      href="https://wa.me/971506746177?text=Hello%20SwK%2C%20I%20would%20like%20to%20plan%20an%20event."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className={`fixed bottom-6 right-6 z-[90] group flex items-center gap-3 bg-black text-white border border-white/20 shadow-2xl pl-4 pr-5 py-3.5 transition-all duration-500 hover:bg-[#1faa59] hover:border-transparent ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none'
      }`}
    >
      <MessageCircle size={18} />
      <span className="font-sans text-[10px] tracking-[0.25em] font-semibold uppercase">
        WhatsApp
      </span>
    </a>
  );
}
