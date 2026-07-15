'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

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



  if (isAdmin) return null;

  const navItems = [
    { name: 'HOME', href: '/' },
    { name: 'ABOUT', href: '/about' },
    { name: 'EVENTS', href: '/events' },
    { name: 'GALLERY', href: '/gallery' },
    { name: 'REVIEWS', href: '/reviews' },
    { name: 'CONTACT', href: '/contact' },
  ];

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname === href;
  };

  // Solid header: after scroll, or on any page other than the homepage hero
  const solid = scrolled || pathname !== '/';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        solid
          ? 'bg-[#C5BBB3]/90 backdrop-blur-md border-b border-black/5 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 flex justify-between items-center">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center select-none">
          <span className="relative block h-8 sm:h-9 w-[52px] sm:w-[60px]">
            {/* Both variants stacked; cross-fade on scroll */}
            <img
              src="/swk-icon-white.png"
              alt="SwK Event Planner"
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${
                solid ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <img
              src="/swk-icon.png"
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${
                solid ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </span>
          <span
            className={`font-sans text-[8px] tracking-[0.35em] ml-3 transition-colors duration-500 uppercase font-medium ${
              solid
                ? 'text-black/65 group-hover:text-black'
                : 'text-white/80 group-hover:text-white'
            }`}
          >
            Event<br />Planner
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-10">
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

          {/* Discreet Admin Link */}
          <Link
            href="/admin/login"
            className={`font-sans text-[9px] tracking-[0.2em] transition-colors duration-300 ml-4 self-center ${
              solid ? 'text-black/20 hover:text-black' : 'text-white/30 hover:text-white'
            }`}
            title="System Administration"
          >
            •
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <Link
            href="/admin/login"
            className={`font-sans text-[9px] tracking-[0.2em] transition-colors duration-300 mr-4 ${
              solid ? 'text-black/20 hover:text-black' : 'text-white/30 hover:text-white'
            }`}
            title="System Administration"
          >
            •
          </Link>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`focus:outline-none transition-colors duration-300 ${
              isOpen || solid ? 'text-black hover:text-neutral-700' : 'text-white hover:text-white/80'
            }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`md:hidden fixed inset-0 top-[60px] z-40 bg-[#C5BBB3] transition-all duration-300 flex flex-col justify-center items-center ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
      >
        <div className="flex flex-col space-y-8 text-center">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`font-serif text-2xl tracking-[0.1em] transition-colors ${
                  active ? 'text-black font-semibold underline underline-offset-8 decoration-1' : 'text-black/75 hover:text-black'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
          <Link
            href="/admin/login"
            className="font-sans text-[10px] tracking-[0.35em] text-black/40 hover:text-black uppercase mt-12"
          >
            ADMIN LOGIN
          </Link>
        </div>
      </div>
    </nav>
  );
}
