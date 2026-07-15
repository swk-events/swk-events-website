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

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || pathname !== '/'
          ? 'bg-[#C5BBB3]/90 backdrop-blur-md border-b border-black/5 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 flex justify-between items-center">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-baseline select-none">
          <span className="font-serif text-xl sm:text-2xl font-bold tracking-widest text-black uppercase">
            SwK
          </span>
          <span className="font-sans text-[8px] tracking-[0.35em] ml-2 text-black/65 group-hover:text-black transition-colors uppercase font-medium">
            Event Planner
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
                className={`font-sans text-xs tracking-[0.2em] relative py-1 transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-black after:transition-transform after:duration-300 ${
                  active 
                    ? 'text-black font-semibold after:scale-x-100' 
                    : 'text-black/60 hover:text-black after:scale-x-0 hover:after:scale-x-100 after:origin-right hover:after:origin-left'
                }`}
              >
                {item.name}
              </Link>
            );
          })}

          {/* Discreet Admin Link */}
          <Link
            href="/admin/login"
            className="font-sans text-[9px] tracking-[0.2em] text-black/20 hover:text-black transition-colors duration-300 ml-4 self-center"
            title="System Administration"
          >
            •
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <Link
            href="/admin/login"
            className="font-sans text-[9px] tracking-[0.2em] text-black/20 hover:text-black transition-colors duration-300 mr-4"
            title="System Administration"
          >
            •
          </Link>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-black hover:text-neutral-700 focus:outline-none"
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
