'use client';

import React from 'react';
import { Compass, Gem, Handshake, Zap } from 'lucide-react';
import Reveal from './Reveal';

const PILLARS = [
  {
    icon: Compass,
    title: 'Aligned With Your Vision',
    desc: "We don't just take briefs — we tune into your ambitions. Your goals shape every choice, every detail, every moment.",
  },
  {
    icon: Gem,
    title: 'Built on Real Outcomes',
    desc: 'Not just promises, but a proven track record. Two decades of consistent delivery have taught us what truly works.',
  },
  {
    icon: Zap,
    title: 'The Last Minute Promise',
    desc: 'No matter the scale, complexity, or timeframe, we deliver. Great events are defined by how well they are executed, not how much time you have.',
  },
  {
    icon: Handshake,
    title: 'A Partner, Start to Finish',
    desc: "We work as your internal team, not outsiders. With shared ownership and transparent collaboration, you'll always know we've got your back.",
  },
];

const MARQUEE_WORDS = [
  'CREATORS', 'PRODUCERS', 'EXPERIENTIAL DESIGNERS', 'VISIONARIES',
  'TECHNICAL DIRECTORS', 'LOGISTIC MASTERS', 'ARCHITECTS OF MEMORIES', 'DREAMERS', 'DOERS',
];

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-background border-t border-black/5 overflow-hidden">
      {/* Identity marquee band */}
      <div className="py-10 border-b border-black/10 select-none" aria-hidden="true">
        <div className="flex whitespace-nowrap animate-marquee w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center">
              {MARQUEE_WORDS.map((word) => (
                <React.Fragment key={`${copy}-${word}`}>
                  <span className="font-serif text-2xl sm:text-4xl font-light text-black/70 uppercase tracking-widest px-6">
                    {word}
                  </span>
                  <span className="font-serif text-2xl sm:text-4xl text-black/25">•</span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="py-24 sm:py-32 max-w-7xl mx-auto px-6 sm:px-12">
        {/* Section Header */}
        <Reveal>
          <div className="space-y-4 mb-16 sm:mb-20 text-center">
            <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase">
              05 / THE DIFFERENCE
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-black uppercase">
              Why Brands Trust <span className="normal-case">SwK</span>
            </h2>
            <p className="font-sans text-xs tracking-widest text-black/60 max-w-xl uppercase font-light leading-relaxed mx-auto">
              Our proven approach to creating exceptional experiences — every single time.
            </p>
          </div>
        </Reveal>

        {/* Pillars grid — every card has its own 1px border; the -mt/-ml offsets
            overlap shared edges so adjacent borders don't double to 2px */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 pt-px pl-px">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <Reveal
                key={pillar.title}
                delay={index * 100}
                className="bg-white border border-black/15 -mt-px -ml-px"
              >
                <div className="group h-full p-8 sm:p-10 hover:bg-black transition-colors duration-500 flex flex-col gap-6 min-h-[280px]">
                  <Icon
                    size={26}
                    strokeWidth={1.25}
                    className="text-black/70 group-hover:text-white transition-colors duration-500"
                  />
                  <div className="mt-auto space-y-3">
                    <h3 className="font-sans text-xs tracking-[0.2em] font-semibold text-black group-hover:text-white uppercase transition-colors duration-500">
                      {pillar.title}
                    </h3>
                    <p className="font-sans text-[12px] text-black/70 group-hover:text-white/70 leading-relaxed font-light transition-colors duration-500">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
