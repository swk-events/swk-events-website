'use client';

import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Reveal from './Reveal';

const FAQS = [
  {
    q: 'How far in advance should we book SwK for our event?',
    a: 'For large-scale corporate events and weddings, we recommend engaging us 3–6 months in advance to secure premium venues and vendors. That said, our Last Minute Promise means we routinely deliver exceptional events on compressed timelines — reach out regardless of your timeframe.',
  },
  {
    q: 'What does end-to-end event management include?',
    a: 'Everything. Concept development, budgeting, venue sourcing, vendor coordination, production, permits and approvals, on-site management, entertainment booking, catering coordination, and post-event dismantling. You work with one dedicated team from the first call to the final teardown.',
  },
  {
    q: 'Do you manage events outside of Dubai?',
    a: 'Yes. While we are headquartered in Dubai Marina, SwK is licensed to operate globally and has delivered events across the UAE and internationally, including destination weddings and multi-city corporate programs.',
  },
  {
    q: 'Can you work within our budget?',
    a: 'Absolutely. Every proposal is tailored to your budget and priorities. We are transparent about where each dirham goes and advise on where investment creates the most impact — without compromising the experience.',
  },
  {
    q: 'What types and sizes of events do you handle?',
    a: 'From intimate private dinners of 20 guests to corporate summits, product launches, gala ceremonies, and weddings with over a thousand attendees. Our process scales; our attention to detail never changes.',
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 sm:py-32 bg-background border-t border-black/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left: header */}
          <div className="lg:col-span-4">
            <Reveal>
              <div className="space-y-4 lg:sticky lg:top-32">
                <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase">
                  08 / QUESTIONS
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl font-bold text-black uppercase leading-tight">
                  Before <br className="hidden lg:block" />
                  You Ask
                </h2>
                <p className="font-sans text-xs tracking-widest text-black/60 uppercase font-light leading-relaxed">
                  The answers our clients most often need when planning with us.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right: accordion */}
          <div className="lg:col-span-8">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <Reveal key={faq.q} delay={index * 60}>
                  <div className="border-b border-black/15">
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="w-full flex items-center justify-between gap-6 py-6 text-left group"
                      aria-expanded={isOpen}
                    >
                      <span
                        className={`font-serif text-lg sm:text-xl font-light tracking-wide transition-colors duration-300 ${
                          isOpen ? 'text-black' : 'text-black/70 group-hover:text-black'
                        }`}
                      >
                        {faq.q}
                      </span>
                      <span
                        className={`shrink-0 w-9 h-9 border flex items-center justify-center transition-all duration-300 ${
                          isOpen
                            ? 'bg-black border-black text-white rotate-45'
                            : 'border-black/20 text-black/60 group-hover:border-black'
                        }`}
                      >
                        <Plus size={16} />
                      </span>
                    </button>
                    <div
                      className={`grid transition-all duration-500 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="font-sans text-sm text-black/70 font-light leading-relaxed pb-6 pr-12 max-w-2xl">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
