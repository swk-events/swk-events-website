'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MapPin, Phone, Mail, MessageCircle, ArrowUpRight } from 'lucide-react';

/* Brand icons — not included in this version of lucide-react */
function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Events', href: '/events' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Reviews', href: '/reviews' },
  { name: 'Contact', href: '/contact' },
];

const SERVICES = [
  'Corporate Events & Conferences',
  'Product Launches & Activations',
  'Gala Dinners & Award Ceremonies',
  'Weddings & Private Celebrations',
  'Hybrid & Virtual Events',
];

export default function Footer() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  if (isAdmin) return null;

  return (
    <footer className="bg-black text-white/60 font-sans relative overflow-hidden">
      {/* Faint oversized brand watermark */}
      <div
        aria-hidden="true"
        className="absolute -bottom-16 -right-8 font-serif text-[14rem] leading-none font-bold text-white/[0.02] select-none pointer-events-none"
      >
        SwK
      </div>


      {/* Main columns */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 py-16 sm:py-20 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">

          {/* Brand column */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-flex items-center gap-3 select-none">
              <img
                src="/swk-icon-white.png"
                alt="SwK Event Planner"
                className="h-12 w-auto object-contain"
              />
              <span className="font-sans text-[10px] tracking-[0.35em] text-white/80 uppercase font-medium">
                Event Planner
              </span>
            </Link>
            <p className="text-xs font-light leading-relaxed text-white/50 max-w-xs">
              Dubai-based event management studio crafting luxury and corporate experiences
              with precision, creativity, and flawless execution — led by founder Suzan Kouli.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com/swkeventplanner"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 border border-white/15 flex items-center justify-center text-white/60 hover:bg-white hover:text-black hover:border-white transition-all duration-300"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href="https://facebook.com/swkeventplanner"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 border border-white/15 flex items-center justify-center text-white/60 hover:bg-white hover:text-black hover:border-white transition-all duration-300"
              >
                <FacebookIcon size={16} />
              </a>
              <a
                href="https://wa.me/971506746177"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 border border-white/15 flex items-center justify-center text-white/60 hover:bg-white hover:text-black hover:border-white transition-all duration-300"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          {/* Explore column */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-[10px] tracking-[0.3em] text-white uppercase font-semibold">
              Explore
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-xs font-light text-white/50 hover:text-white tracking-widest uppercase transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services column */}
          <div className="lg:col-span-3 space-y-6">
            <h3 className="text-[10px] tracking-[0.3em] text-white uppercase font-semibold">
              Signature Services
            </h3>
            <ul className="space-y-3">
              {SERVICES.map((service) => (
                <li key={service}>
                  <Link
                    href="/events"
                    className="text-xs font-light text-white/50 hover:text-white leading-relaxed transition-colors duration-300"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div className="lg:col-span-3 space-y-6">
            <h3 className="text-[10px] tracking-[0.3em] text-white uppercase font-semibold">
              Get In Touch
            </h3>
            <ul className="space-y-5 text-xs font-light">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-white/40 mt-0.5 shrink-0" />
                <span className="text-white/50 leading-relaxed">
                  Marina Plaza, Dubai Marina<br />
                  Dubai, United Arab Emirates
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={15} className="text-white/40 mt-0.5 shrink-0" />
                <a href="tel:+971506746177" className="text-white/50 hover:text-white transition-colors">
                  +971 50 674 6177
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={15} className="text-white/40 mt-0.5 shrink-0" />
                <a href="mailto:suzan@swkeventplanner.ae" className="text-white/50 hover:text-white transition-colors">
                  suzan@swkeventplanner.ae
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 relative z-10">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] tracking-[0.15em]">
          <span className="font-light text-white/40 uppercase">
            &copy; {new Date().getFullYear()} SwK Event Planner. All rights reserved.
          </span>
          <span className="font-light text-white/40 uppercase">
            Crafted in Dubai — Operating Globally
          </span>
          <Link href="/admin" className="text-white/20 hover:text-white transition-colors uppercase">
            Console
          </Link>
        </div>
      </div>
    </footer>
  );
}
