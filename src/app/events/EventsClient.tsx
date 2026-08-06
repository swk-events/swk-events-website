'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import InquiryModal from '@/components/InquiryModal';
import Reveal from '@/components/Reveal';
import { EventOffer } from '@/lib/db';
import eventHeroImage from '@/assets/images/pre-event-planning.jpg';

interface EventsClientProps {
  initialEvents: EventOffer[];
}

export default function EventsClient({ initialEvents }: EventsClientProps) {
  const [activeInquiryEvent, setActiveInquiryEvent] = useState<EventOffer | null>(null);
  const [activeEventId, setActiveEventId] = useState<string | null>(
    initialEvents[0]?.id ?? null
  );

  useEffect(() => {
    if (initialEvents.length === 0) return;

    const elements = initialEvents
      .map((event) => document.getElementById(`event-${event.id}`))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const visibility = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id.replace(/^event-/, '');
          visibility.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let bestId: string | null = null;
        let bestRatio = 0;
        visibility.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestId) setActiveEventId(bestId);
      },
      {
        rootMargin: '-20% 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.55, 0.75, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [initialEvents]);

  const scrollToEvent = (id: string) => {
    setActiveEventId(id);
    document.getElementById(`event-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-background">
      {/* 1. Cinematic centered hero — distinct from About/Contact bottom-left layout */}
      <section className="relative min-h-[78vh] sm:min-h-[92vh] flex flex-col overflow-hidden bg-black">
        <img
          src={eventHeroImage.src}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/85" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.45)_100%)]" />

        {/* Vertical edge label */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 z-10 hidden origin-center -translate-y-1/2 -rotate-90 font-sans text-[10px] tracking-[0.45em] text-white/35 uppercase sm:left-8 lg:block"
        >
          The Portfolio
        </span>

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-16 pt-32 text-center sm:px-12">
          <Reveal>
            <div className="mx-auto max-w-4xl space-y-7">
              <span className="block font-sans text-[10px] tracking-[0.4em] text-white/60 uppercase sm:text-xs">
                Dubai · Worldwide
              </span>

              <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white uppercase leading-[0.95] tracking-wide">
                Events We Specialize In
              </h1>

              <div className="mx-auto h-px w-16 bg-white/35" aria-hidden="true" />

              <p className="mx-auto max-w-lg font-sans text-sm text-white/70 font-light leading-relaxed">
                Tailored architecture, production, and direction for high-concept gatherings,
                delivered end to end by one dedicated team.
              </p>

              <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    const first = initialEvents[0]?.id;
                    if (first) scrollToEvent(first);
                    else document.getElementById('events-listing')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto bg-white text-black text-xs font-sans tracking-[0.25em] font-semibold py-4 px-10 border border-white hover:bg-transparent hover:text-white transition-all duration-300 uppercase"
                >
                  Browse Disciplines
                </button>
                <Link
                  href="/contact"
                  className="w-full sm:w-auto bg-transparent text-white text-xs font-sans tracking-[0.25em] font-semibold py-4 px-10 border border-white/30 hover:border-white hover:bg-white/10 transition-all duration-300 uppercase text-center"
                >
                  Start Planning
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="relative z-10 border-t border-white/15">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-4 sm:flex-row sm:px-12">
            <span className="font-sans text-[10px] tracking-[0.3em] text-white/45 uppercase">
              {String(initialEvents.length).padStart(2, '0')} Disciplines
            </span>
            <span className="hidden font-sans text-[10px] tracking-[0.3em] text-white/35 uppercase sm:block">
              Architecture · Production · Direction
            </span>
            <button
              type="button"
              onClick={() =>
                document.getElementById('events-listing')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="font-sans text-[10px] tracking-[0.3em] text-white/55 uppercase hover:text-white transition-colors"
            >
              Scroll to explore
            </button>
          </div>
        </div>
      </section>

      {/* 2. Listing — sticky index + alternating cases */}
      {initialEvents.length === 0 ? (
        <section id="events-listing" className="max-w-7xl mx-auto px-6 sm:px-12 py-10 text-center">
          <p className="font-sans text-xs uppercase tracking-widest text-black/40">
            Our event listings are being updated. Please check back shortly.
          </p>
        </section>
      ) : (
        <section id="events-listing" className="max-w-7xl mx-auto px-6 sm:px-12 py-6 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Sticky index */}
            <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-28">
              <Reveal>
                <span className="block font-sans text-[10px] tracking-[0.3em] text-black/40 uppercase mb-6">
                  Browse
                </span>
                <nav className="space-y-0 border-t border-black/10">
                  {initialEvents.map((event, index) => {
                    const isActive = activeEventId === event.id;
                    return (
                      <button
                        key={event.id}
                        type="button"
                        onClick={() => scrollToEvent(event.id)}
                        aria-current={isActive ? 'true' : undefined}
                        className={`group relative w-full flex items-baseline gap-4 py-4 pl-3 border-b border-black/10 text-left transition-colors ${
                          isActive ? 'bg-black/[0.03]' : 'hover:bg-black/[0.02]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute left-0 top-0 bottom-0 w-[2px] bg-black transition-opacity duration-300 ${
                            isActive ? 'opacity-100' : 'opacity-0'
                          }`}
                        />
                        <span
                          className={`font-serif text-sm tabular-nums transition-colors duration-300 ${
                            isActive
                              ? 'text-black'
                              : 'text-black/30 group-hover:text-black/60'
                          }`}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`font-sans text-[11px] tracking-[0.12em] uppercase leading-snug transition-colors duration-300 ${
                            isActive
                              ? 'text-black font-semibold'
                              : 'text-black/70 group-hover:text-black'
                          }`}
                        >
                          {event.title}
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </Reveal>
            </aside>

            {/* Cases */}
            <div className="lg:col-span-9 space-y-20 sm:space-y-28">
              {initialEvents.map((event, index) => {
                const scopeItems = (event.scope || '')
                  .split('•')
                  .map((s) => s.trim())
                  .filter(Boolean);
                const isReversed = index % 2 === 1;

                return (
                  <article
                    key={event.id}
                    id={`event-${event.id}`}
                    className="scroll-mt-28"
                  >
                    <div
                      className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center ${
                        isReversed ? 'md:[&>*:first-child]:order-2' : ''
                      }`}
                    >
                      <Reveal
                        from={isReversed ? 'right' : 'left'}
                        className="md:col-span-7"
                      >
                        <button
                          type="button"
                          onClick={() => setActiveInquiryEvent(event)}
                          className="group relative block w-full overflow-hidden border border-black/10 bg-neutral-200 text-left"
                        >
                          <div className="aspect-[4/3] sm:aspect-[16/10] overflow-hidden">
                            <img
                              src={event.image}
                              alt={event.title}
                              loading={index === 0 ? 'eager' : 'lazy'}
                              className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                            />
                          </div>
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
                          <span className="absolute top-4 left-4 sm:top-6 sm:left-6 font-serif text-4xl sm:text-5xl font-light text-white/80 leading-none drop-shadow-sm">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                        </button>
                      </Reveal>

                      <Reveal
                        from={isReversed ? 'left' : 'right'}
                        delay={100}
                        className="md:col-span-5"
                      >
                        <div className="space-y-5">
                          <span className="block font-sans text-[10px] tracking-[0.3em] text-black/40 uppercase">
                            Offering {String(index + 1).padStart(2, '0')}
                          </span>
                          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-black uppercase leading-[1.1] tracking-wide">
                            {event.title}
                          </h2>
                          <p className="font-sans text-sm text-black/70 font-light leading-relaxed">
                            {event.description}
                          </p>

                          {scopeItems.length > 0 && (
                            <div className="pt-2 border-t border-black/10">
                              <span className="block font-sans text-[9px] tracking-[0.25em] text-black/40 uppercase mb-3 mt-4">
                                Planning Scope
                              </span>
                              <ul className="space-y-2">
                                {scopeItems.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-3 font-sans text-xs text-black/70 font-light"
                                  >
                                    <span className="mt-1.5 block h-px w-4 shrink-0 bg-black/30" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          <div className="pt-2">
                            <button
                              type="button"
                              onClick={() => setActiveInquiryEvent(event)}
                              className="bg-black text-white text-xs font-sans tracking-[0.25em] font-semibold py-4 px-8 border border-black hover:bg-transparent hover:text-black transition-all duration-300 uppercase"
                            >
                              Inquire About This
                            </button>
                          </div>
                        </div>
                      </Reveal>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 3. Closing CTA */}
      <section className="relative overflow-hidden bg-black text-white">
        <div
          aria-hidden="true"
          className="absolute -bottom-16 -right-4 font-serif text-[12rem] sm:text-[16rem] leading-none font-bold text-white/[0.03] select-none pointer-events-none"
        >
          SwK
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 py-8 sm:py-12">
          <Reveal>
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <span className="block font-sans text-xs tracking-[0.35em] text-white/45 uppercase">
                Beyond The Portfolio
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold uppercase leading-[1.05]">
                Don&apos;t See Your Occasion?
              </h2>
              <p className="font-sans text-sm text-white/55 font-light leading-relaxed max-w-xl mx-auto">
                Every brief is unique. Tell us what you&apos;re imagining and we&apos;ll design it
                from the ground up.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="inline-block bg-white text-black text-xs font-sans tracking-[0.25em] font-semibold py-4 px-10 border border-white hover:bg-transparent hover:text-white transition-all duration-300 uppercase"
                >
                  Design A Bespoke Event
                </Link>
                <Link
                  href="/gallery"
                  className="inline-block bg-transparent text-white text-xs font-sans tracking-[0.25em] font-semibold py-4 px-10 border border-white/25 hover:border-white transition-all duration-300 uppercase"
                >
                  View Gallery
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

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
