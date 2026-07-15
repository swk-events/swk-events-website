'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import InquiryModal from '@/components/InquiryModal';
import Reveal from '@/components/Reveal';
import { EventOffer } from '@/lib/db';

interface EventsClientProps {
  initialEvents: EventOffer[];
}

export default function EventsClient({ initialEvents }: EventsClientProps) {
  const [activeInquiryEvent, setActiveInquiryEvent] = useState<EventOffer | null>(null);

  return (
    <div className="pt-20 bg-background">
      {/* 1. Page Header */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 pt-16 sm:pt-24 pb-16 border-b border-black/5">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div>
              <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase mb-4">
                THE PORTFOLIO
              </span>
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold text-black uppercase leading-[1.05]">
                Events We <br />
                <span className="italic normal-case">Specialize In</span>
              </h1>
            </div>
            <div className="max-w-md space-y-4">
              <p className="font-sans text-sm text-black/70 font-light leading-relaxed">
                Tailored architecture, production, and direction for high-concept gatherings.
                Every offering is delivered end to end by one dedicated team.
              </p>
              <span className="block font-sans text-[10px] tracking-[0.3em] text-black/40 uppercase">
                {String(initialEvents.length).padStart(2, '0')} Disciplines — Dubai & Worldwide
              </span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 2. Event Cases */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 py-16 sm:py-24 space-y-24 sm:space-y-32">
        {initialEvents.map((event, index) => {
          const scopeItems = (event.scope || '')
            .split('•')
            .map((s) => s.trim())
            .filter(Boolean);

          return (
            <article key={event.id} className="group">
              {/* Image with overlaid title */}
              <Reveal>
                <div
                  onClick={() => setActiveInquiryEvent(event)}
                  className="relative w-full aspect-[16/9] sm:aspect-[21/9] overflow-hidden border border-black/10 bg-neutral-200 cursor-pointer"
                >
                  <img
                    src={event.image}
                    alt={event.title}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  {/* Oversized index */}
                  <span className="absolute top-4 right-6 sm:top-8 sm:right-10 font-serif text-6xl sm:text-8xl font-light text-white/25 select-none leading-none">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  {/* Title overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 flex items-end justify-between gap-6">
                    <div>
                      <span className="block font-sans text-[10px] tracking-[0.3em] text-white/60 uppercase mb-2">
                        SIGNATURE OFFERING
                      </span>
                      <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white uppercase tracking-wide leading-tight">
                        {event.title}
                      </h2>
                    </div>
                    <span className="hidden sm:flex w-12 h-12 shrink-0 border border-white/30 items-center justify-center text-white transition-all duration-300 group-hover:bg-white group-hover:text-black">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </div>
              </Reveal>

              {/* Details row */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mt-10">
                <div className="lg:col-span-6">
                  <Reveal from="left" delay={100}>
                    <p className="font-sans text-sm text-black/75 font-light leading-relaxed">
                      {event.description}
                    </p>
                    <div className="mt-8">
                      <button
                        onClick={() => setActiveInquiryEvent(event)}
                        className="bg-black text-white text-xs font-sans tracking-[0.25em] font-semibold py-4 px-8 border border-black hover:bg-transparent hover:text-black transition-all duration-300 uppercase"
                      >
                        Inquire About This
                      </button>
                    </div>
                  </Reveal>
                </div>

                {scopeItems.length > 0 && (
                  <div className="lg:col-span-6">
                    <Reveal from="right" delay={200}>
                      <span className="block font-sans text-[10px] tracking-[0.3em] text-black/50 uppercase mb-4">
                        PLANNING SCOPE
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {scopeItems.map((item) => (
                          <span
                            key={item}
                            className="font-sans text-[10px] tracking-[0.15em] uppercase text-black/70 border border-black/15 px-3 py-2 hover:bg-black hover:text-white transition-colors duration-300"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </Reveal>
                  </div>
                )}
              </div>
            </article>
          );
        })}

        {initialEvents.length === 0 && (
          <div className="text-center py-24 text-black/40 font-sans text-xs uppercase tracking-widest">
            Our event listings are being updated. Please check back shortly.
          </div>
        )}
      </section>

      {/* 3. Bespoke CTA */}
      <section className="bg-black text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -bottom-20 -right-6 font-serif text-[14rem] leading-none font-bold text-white/[0.02] select-none pointer-events-none"
        >
          SwK
        </div>
        <div className="max-w-7xl mx-auto px-6 sm:px-12 py-20 sm:py-28 relative z-10 text-center">
          <Reveal>
            <span className="block font-sans text-xs tracking-[0.35em] text-white/50 uppercase mb-6">
              BEYOND THE PORTFOLIO
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold uppercase leading-tight max-w-3xl mx-auto">
              Don&apos;t see your <span className="italic normal-case">occasion?</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm tracking-widest text-white/60 uppercase font-light mt-6 max-w-xl mx-auto leading-relaxed">
              Every brief is unique. Tell us what you&apos;re imagining and we&apos;ll design it from the ground up.
            </p>
            <div className="mt-10">
              <Link
                href="/contact"
                className="inline-block bg-white text-black text-xs font-sans tracking-[0.25em] font-semibold py-4 px-10 border border-white hover:bg-transparent hover:text-white transition-all duration-300 uppercase"
              >
                Design A Bespoke Event
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Inquiry Modal */}
      {activeInquiryEvent && (
        <InquiryModal
          event={activeInquiryEvent}
          onClose={() => setActiveInquiryEvent(null)}
          eventOptions={initialEvents}
        />
      )}
    </div>
  );
}
