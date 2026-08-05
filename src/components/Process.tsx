'use client';

import React from 'react';
import Reveal from './Reveal';
import discover from '../assets/images/discover.jpg';
import design from '../assets/images/design.png';
import planb from '../assets/images/planb.jpg';
import execute from '../assets/images/execute.jpg';
import celebrate from '../assets/images/celebrate.jpg';

const processSteps = [
  {
    num: '01',
    title: 'Discover',
    desc: 'Understanding your objectives, audience, and unique event vision.',
    image: discover.src,
  },
  {
    num: '02',
    title: 'Design',
    desc: 'Developing creative concepts, themes, bespoke layouts, and sensory experiences.',
    image: design.src,
  },
  {
    num: '03',
    title: 'Plan',
    desc: 'Managing budgets, timelines, elite vendors, logistics, and master schedules.',
    image: planb.src,
  },
  {
    num: '04',
    title: 'Execute',
    desc: 'Delivering flawless on site coordination with our single dedicated management team.',
    image: execute.src,
  },
  {
    num: '05',
    title: 'Celebrate',
    desc: 'Creating memorable moments while ensuring every detail exceeds expectations.',
    image: celebrate.src,
  },
];

export default function Process() {
  return (
    <section id="process" className="bg-background border-t border-black/5">
      <div className="py-6 px-4 sm:py-12 sm:px-12 max-w-7xl mx-auto relative overflow-hidden">
        <img
          src="/swk-icon.png"
          alt=""
          aria-hidden="true"
          className="absolute -top-8 -right-10 sm:right-4 w-64 sm:w-[26rem] opacity-[0.05] select-none pointer-events-none [mask-image:linear-gradient(to_bottom,black_30%,transparent_95%)]"
        />

        <div className="space-y-4 mb-5 sm:mb-8 text-center lg:text-left relative">
          <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase">
            02 / THE METHODOLOGY
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-black uppercase">
            Our Process
          </h2>
          <p className="font-sans text-xs tracking-widest text-black/60 max-w-xl uppercase font-light leading-relaxed mx-auto lg:mx-0">
            A comprehensive, structured roadmap that aligns every element for flawless execution.
          </p>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[7px] left-0 right-0 h-px bg-black/15"
          />
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-0 bottom-0 left-[7px] w-px bg-black/15"
          />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-y-10 lg:gap-x-8 pl-8 lg:pl-0">
            {processSteps.map((step, index) => (
              <Reveal key={step.num} delay={index * 120}>
                <div className="group relative lg:pt-10">
                  <span
                    aria-hidden="true"
                    className="absolute -left-8 top-1 lg:left-0 lg:top-0 w-[15px] h-[15px] rounded-full border border-black/30 bg-white flex items-center justify-center"
                  >
                    <span className="w-[5px] h-[5px] rounded-full bg-black scale-75 group-hover:scale-100 transition-transform duration-300" />
                  </span>

                  <span
                    aria-hidden="true"
                    className="absolute -top-3 lg:top-5 right-2 font-serif text-7xl font-light text-black/[0.05] group-hover:text-black/[0.1] transition-colors duration-500 select-none pointer-events-none"
                  >
                    {step.num}
                  </span>

                  <div className="relative border border-black/10 group-hover:border-black bg-white overflow-hidden flex flex-col h-full min-h-52 transition-colors duration-500">
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <img
                        src={step.image}
                        alt=""
                        aria-hidden="true"
                        className="h-full w-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-black/55" />
                    </div>

                    <div className="relative z-10 p-6 flex flex-col h-full min-h-52">
                      <span className="font-serif text-2xl font-light text-black/50 group-hover:text-white transition-colors duration-500">
                        {step.num}
                      </span>

                      <div className="space-y-2 mt-auto pt-6">
                        <span className="block w-6 h-px bg-black/25 group-hover:w-10 group-hover:bg-white transition-all duration-500" />
                        <h4 className="font-sans text-xs tracking-widest font-semibold text-black group-hover:text-white uppercase transition-colors duration-500">
                          {step.title}
                        </h4>
                        <p className="font-sans text-[11px] text-black/70 group-hover:text-white/80 leading-relaxed font-light transition-colors duration-500">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
