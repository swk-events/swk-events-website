'use client';

import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

export default function CtaBand() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-[#0A0A0A] text-white overflow-hidden">
      {/* Background image with heavy dark overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1920&q=80"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 py-24 sm:py-32 text-center">
        <Reveal>
          <span className="block font-sans text-xs tracking-[0.35em] text-white/50 uppercase mb-6">
            READY WHEN YOU ARE
          </span>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light uppercase leading-[1.15] max-w-4xl mx-auto">
            Let&apos;s Craft Your Next
            <span className="italic normal-case font-serif"> unforgettable </span>
            Experience
          </h2>
        </Reveal>
        <Reveal delay={240}>
          <p className="font-sans text-xs sm:text-sm tracking-widest text-white/60 uppercase font-light mt-6 max-w-xl mx-auto leading-relaxed">
            Get a free consultation and tailored proposal for your event. Professional planning, guaranteed.
          </p>
        </Reveal>

        <Reveal delay={360}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
            <button
              onClick={scrollToContact}
              className="group w-full sm:w-auto bg-white text-black text-xs font-sans tracking-[0.25em] font-semibold py-4 px-10 border border-white hover:bg-transparent hover:text-white transition-all duration-300 uppercase flex items-center justify-center gap-3"
            >
              Get A Free Consultation
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <a
              href="https://wa.me/971506746177?text=Hello%20SwK%2C%20I%20would%20like%20to%20plan%20an%20event."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto text-white text-xs font-sans tracking-[0.25em] font-semibold py-4 px-10 border border-white/30 hover:border-white hover:bg-white hover:text-black transition-all duration-300 uppercase flex items-center justify-center gap-3"
            >
              <MessageCircle size={14} />
              WhatsApp Us
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
