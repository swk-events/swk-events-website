'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, MessageCircle } from 'lucide-react';

function InstagramIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/swkeventplanner',
    icon: InstagramIcon,
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com/swkeventplanner',
    icon: FacebookIcon,
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/971506746177',
    icon: MessageCircle,
  },
] as const;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Exclude navbar styling if we are inside the admin panel
  const isAdmin = pathname?.startsWith('/admin');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock page scroll while the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (isAdmin) return null;

  const navItems = [
    { name: 'HOME', href: '/' },
    { name: 'ABOUT', href: '/about' },
    { name: 'EVENTS', href: '/events' },
    { name: 'GALLERY', href: '/gallery' },
    { name: 'CONTACT', href: '/contact' },
  ];

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname === href;
  };

  // Solid header: after scroll, on any page other than the homepage hero,
  // or while the mobile drawer is open (white background needs dark header content)
  const solid = scrolled || pathname !== '/' || isOpen;

  const socialLinkClass = solid
    ? 'border-black/15 text-black/55 hover:bg-black hover:text-white hover:border-black'
    : 'border-white/25 text-white/70 hover:bg-white hover:text-black hover:border-white';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isOpen
          ? // Opaque white, no backdrop-blur: a blur filter turns the nav into the
            // containing block for the fixed drawer and breaks its full-screen layout
            'bg-background py-4'
          : solid
          ? 'bg-background/90 backdrop-blur-md border-b border-black/5 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 flex justify-between items-center gap-6">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center select-none shrink-0">
          <span className="relative block h-9 sm:h-11 w-[140px] sm:w-[180px]">
            {/* Black wordmark for solid/light header */}
            <img
              src="/SwK_Logo_header.svg"
              alt="SwK Event Planner"
              className={`absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-500 ${
                solid ? 'opacity-100' : 'opacity-0'
              }`}
            />
            {/* White wordmark for transparent hero header */}
            <img
              src="/SwK_Logo_header.svg"
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full object-contain object-left brightness-0 invert transition-opacity duration-500 ${
                solid ? 'opacity-0' : 'opacity-100'
              }`}
            />
          </span>
        </Link>

        {/* Desktop Navigation + Socials */}
        <div className="hidden md:flex items-center gap-8 lg:gap-10">
          <div className="flex items-center space-x-8 lg:space-x-10">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`font-sans text-xs tracking-[0.2em] relative py-1 transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:transition-transform after:duration-300 ${
                    solid ? 'after:bg-black' : 'after:bg-white'
                  } ${
                    active
                      ? `font-semibold after:scale-x-100 ${solid ? 'text-black' : 'text-white'}`
                      : `after:scale-x-0 hover:after:scale-x-100 after:origin-right hover:after:origin-left ${
                          solid ? 'text-black/60 hover:text-black' : 'text-white/75 hover:text-white'
                        }`
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          <div
            className={`flex items-center gap-2 pl-6 border-l ${
              solid ? 'border-black/10' : 'border-white/20'
            }`}
          >
            {SOCIAL_LINKS.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className={`w-9 h-9 border flex items-center justify-center transition-all duration-300 ${socialLinkClass}`}
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Mobile: socials + menu */}
        <div className="md:hidden flex items-center gap-2">
          {SOCIAL_LINKS.map(({ name, href, icon: Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className={`w-8 h-8 border flex items-center justify-center transition-all duration-300 ${socialLinkClass}`}
            >
              <Icon size={14} />
            </a>
          ))}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`ml-1 focus:outline-none transition-colors duration-300 ${
              isOpen || solid ? 'text-black hover:text-neutral-700' : 'text-white hover:text-white/80'
            }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Backdrop — dims the page behind the dropdown, tap to close */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 -z-10 h-dvh bg-black/40"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Dropdown Menu — compact panel under the header */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 z-0 bg-background border-b border-black/10 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.18)] transition-all duration-300 ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3 pointer-events-none'
        }`}
      >
        <div className="px-6 pt-1 pb-5">
          {navItems.map((item, index) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="group flex items-center justify-between py-3 border-b border-black/5"
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-sans text-[9px] tracking-[0.2em] text-black/35">
                    0{index + 1}
                  </span>
                  <span
                    className={`font-serif text-lg tracking-[0.08em] transition-colors ${
                      active ? 'text-black font-semibold' : 'text-black/70 group-hover:text-black'
                    }`}
                  >
                    {item.name}
                  </span>
                </span>
                {active && <span className="w-1.5 h-1.5 rounded-full bg-black" aria-hidden="true" />}
              </Link>
            );
          })}

          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="mt-5 block text-center bg-black text-white text-[10px] font-sans tracking-[0.25em] font-semibold py-3.5 uppercase border border-black active:bg-white active:text-black transition-colors"
          >
            Start Your Event Journey
          </Link>
        </div>
      </div>
    </nav>
  );
}
