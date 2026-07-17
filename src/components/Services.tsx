'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import preEventPlanningImage from '../assets/pre-event-planning.jpg';
import eventDayManagementImage from '../assets/Evnt-day-mgmnt.jpg';

interface Service {
  num: string;
  title: string;
  desc: string;
  items: string[];
  image: string;
}

const SERVICES: Service[] = [
  {
    num: '01',
    title: 'Pre-Event Planning',
    desc: 'Successful events begin with meticulous planning. Our pre-event planning process covers every aspect of preparation, including concept development, budgeting, venue sourcing, event design, vendor coordination, production planning, logistics, scheduling, guest management, permits, and contingency planning. Working closely with our clients, we develop a comprehensive event roadmap that ensures every element is aligned, organized, and ready for flawless execution..',
    items: ['Event concept and theme development', 'Budget planning and cost control', 'Venue sourcing and booking', 'Event timeline and project management', 'Vendor sourcing and negotiation', 'Event permits and approvals'],
    image: preEventPlanningImage.src,
  },
  {
    num: '02',
    title: 'Event Day Management',
    desc: 'On the day of the event, our dedicated team takes complete control of the execution, allowing clients to focus on their guests and objectives. We oversee venue setup, supplier coordination, technical production, stage management, registration, guest flow, entertainment scheduling, catering coordination, and real-time problem solving. With experienced event managers on-site, we ensure every aspect runs smoothly, delivering a seamless and memorable experience from start to finish.',
    items: ['On-site coordination', 'Vendor management', 'Guest assistance', 'Program execution', 'Troubleshooting', 'VIP management'],
    image: eventDayManagementImage.src,
  },
  {
    num: '03',
    title: 'End-to-End Event Management',
    desc: 'Our integrated approach ensures consistency, efficiency, and exceptional quality, transforming ideas into unforgettable experiences while delivering complete peace of mind.',
    items: ['Product Launches', 'Office Launches', 'Brand Showcases', 'VIP Guest Management', 'Media Briefings', 'Ribbon Ceremonies'],
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=85',
  },
  {
    num: '04',
    title: 'Special Projects',
    desc: 'Tailor-made experiences where every detail aligns with your unique vision and objectives.',
    items: ['Delegation Visits', 'Investor Meets', 'CSR Showcases', 'Government Events', 'Exhibitions', 'Cultural Programs'],
    image: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200&q=85',
  },
];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="services" className="py-24 sm:py-32 bg-[#0F0E0D] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16 sm:mb-20">
            <div className="space-y-4">
              <span className="block font-sans text-xs tracking-[0.3em] text-white/40 uppercase">
                03 / OUR SERVICES
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold uppercase leading-tight">
              WHAT WE CRAFT
              </h2>
            </div>
            <p className="font-sans text-xs tracking-widest text-white/50 max-w-md uppercase font-light leading-relaxed lg:text-right">
              From bold ideas to seamless execution — six disciplines, one dedicated team.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left: interactive service list */}
          <div className="lg:col-span-7">
            {SERVICES.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <Reveal key={service.num} delay={index * 60}>
                  <div
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    className={`group border-b border-white/10 py-6 sm:py-7 cursor-pointer transition-colors duration-500 ${
                      isActive ? 'border-white/30' : ''
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-5 sm:gap-8">
                        <span
                          className={`font-serif text-sm transition-colors duration-500 ${
                            isActive ? 'text-white' : 'text-white/30'
                          }`}
                        >
                          {service.num}
                        </span>
                        <h3
                          className={`font-serif text-xl sm:text-3xl font-bold uppercase tracking-wide transition-all duration-500 ${
                            isActive ? 'text-white translate-x-2' : 'text-white/50'
                          }`}
                        >
                          {service.title}
                        </h3>
                      </div>
                      <ArrowUpRight
                        size={20}
                        className={`shrink-0 transition-all duration-500 ${
                          isActive ? 'text-white rotate-0 opacity-100' : 'text-white/30 -rotate-45 opacity-40'
                        }`}
                      />
                    </div>

                    {/* Expanding detail */}
                    <div
                      className={`grid transition-all duration-500 ease-out ${
                        isActive ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0 mt-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="font-sans text-sm text-white/60 font-light leading-relaxed max-w-xl pl-0 sm:pl-14">
                          {service.desc}
                        </p>
                        <div className="flex flex-wrap gap-2 mt-4 pl-0 sm:pl-14">
                          {service.items.map((item) => (
                            <span
                              key={item}
                              className="font-sans text-[10px] tracking-[0.15em] uppercase text-white/70 border border-white/15 px-3 py-1.5 hover:bg-white hover:text-black transition-colors duration-300"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Right: sticky preview image */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="sticky top-32">
              <div className="relative aspect-[4/5] overflow-hidden border border-white/10">
                {SERVICES.map((service, index) => (
                  <img
                    key={service.num}
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                      index === activeIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                    }`}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <span className="block font-sans text-[10px] tracking-[0.3em] text-white/60 uppercase mb-2">
                    {SERVICES[activeIndex].num} — SIGNATURE SERVICE
                  </span>
                  <h4 className="font-serif text-2xl text-white font-bold uppercase tracking-wider">
                    {SERVICES[activeIndex].title}
                  </h4>
                </div>
              </div>

              <Link
                href="/contact"
                className="mt-6 block w-full text-center bg-white text-black text-xs font-sans tracking-[0.25em] font-semibold py-4 hover:bg-transparent hover:text-white border border-white transition-all duration-300 uppercase"
              >
                Start Your Event Journey
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
