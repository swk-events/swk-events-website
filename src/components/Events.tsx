'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { EventOffer } from '@/lib/db';
import Reveal from './Reveal';

interface EventsProps {
  events: EventOffer[];
  onInquire: (event: EventOffer) => void;
}

export default function Events({ events, onInquire }: EventsProps) {
  const previewEvents = events.slice(0, 4);

  return (
    <section id="events" className="py-24 sm:py-32 bg-background border-t border-black/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Section Header */}
        <div className="space-y-4 mb-20 text-center lg:text-left">
          <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase">
            04 / PORTFOLIO
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-black uppercase">
            Events We Specialize In
          </h2>
          <p className="font-sans text-xs tracking-widest text-black/60 max-w-xl uppercase font-light leading-relaxed mx-auto lg:mx-0">
            From corporate summits to private celebrations — the occasions we plan and deliver.
          </p>
        </div>

        {/* Dynamic Alternating Events List */}
        <div className="space-y-24 sm:space-y-32">
          {previewEvents.map((event, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={event.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center"
              >
                {/* Image Column — slides in from the outer edge */}
                <div
                  className={`lg:col-span-7 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <Reveal from={isEven ? 'left' : 'right'} className="relative">
                    <div className="relative w-full aspect-[16/10] overflow-hidden border border-black/10 bg-neutral-200">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover transition-all duration-[1200ms] ease-out hover:scale-102"
                        loading="lazy"
                      />
                    </div>
                    {/* Subtle editorial framing lines */}
                    <div className={`hidden lg:block absolute -top-4 -bottom-4 w-[1px] bg-black/5 ${
                      isEven ? '-left-6' : '-right-6'
                    }`} />
                  </Reveal>
                </div>

                {/* Details Column — slides in from the opposite side */}
                <Reveal
                  from={isEven ? 'right' : 'left'}
                  delay={120}
                  className={`lg:col-span-5 space-y-6 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <span className="font-sans text-[10px] tracking-[0.3em] text-black/40 uppercase block">
                    CATEGORY 0{index + 1}
                  </span>
                  
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-black uppercase tracking-wide">
                    {event.title}
                  </h3>
                  
                  <p className="font-sans text-sm text-black/80 font-light leading-relaxed">
                    {event.description}
                  </p>

                  {event.scope && (
                    <div className="pt-4 border-t border-black/10">
                      <span className="block font-sans text-[9px] tracking-[0.25em] text-black/50 uppercase mb-2">
                        PLANNING SCOPE
                      </span>
                      <p className="font-sans text-xs text-black/80 leading-relaxed font-light">
                        {event.scope}
                      </p>
                    </div>
                  )}

                  <div className="pt-6">
                    <button
                      onClick={() => onInquire(event)}
                      className="bg-black text-white text-xs font-sans tracking-[0.25em] font-semibold py-4 px-8 hover:bg-neutral-900 border border-black hover:bg-transparent hover:text-black transition-all duration-300 shadow-md uppercase"
                    >
                      INQUIRE NOW
                    </button>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>

        {/* View all events — only when there are more than the homepage preview */}
        {events.length > 4 && (
          <Reveal>
            <div className="mt-24 sm:mt-32 text-center">
              <Link
                href="/events"
                className="group inline-flex items-center gap-3 border border-black text-black text-xs font-sans tracking-[0.25em] font-semibold py-4 px-10 hover:bg-black hover:text-white transition-all duration-300 uppercase"
              >
                View All Events
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        )}

      </div>
    </section>
  );
}
