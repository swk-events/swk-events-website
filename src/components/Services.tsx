'use client';

import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';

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
    title: 'Business Events',
    desc: 'Extraordinary conferences and summits that inspire, educate, and propel organizations forward.',
    items: ['Conferences', 'All Hands', 'Annual Kick-Offs', 'Leadership Meets', 'Summits', 'Customer Meets'],
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80',
  },
  {
    num: '02',
    title: 'Celebration Galore',
    desc: 'Corporate celebrations that go beyond marking a date on the calendar — with style and distinction.',
    items: ['Annual Days', 'Themed Celebrations', 'Rewards & Recognition', 'Gala Nights', 'Family Days', 'Team Offsites'],
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80',
  },
  {
    num: '03',
    title: 'Launches & Inaugurations',
    desc: 'End-to-end execution of launches and inaugurations tailored to your brand identity.',
    items: ['Product Launches', 'Office Launches', 'Brand Showcases', 'VIP Guest Management', 'Media Briefings', 'Ribbon Ceremonies'],
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80',
  },
  {
    num: '04',
    title: 'Weddings & Private Affairs',
    desc: 'Intimate celebrations crafted from concept design to complete execution, with every detail considered.',
    items: ['Destination Weddings', 'Receptions', 'Floral Production', 'Entertainment', 'Private Parties', 'Anniversaries'],
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
  },
  {
    num: '05',
    title: 'Hybrid & Virtual Events',
    desc: 'Seamlessly combining in-person and virtual components for dynamic, borderless experiences.',
    items: ['Hybrid Townhalls', 'Virtual Summits', 'Online Launches', 'Hybrid Conferences', 'Remote Engagement', 'Live Streaming'],
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=900&q=80',
  },
  {
    num: '06',
    title: 'Special Projects',
    desc: 'Tailor-made experiences where every detail aligns with your unique vision and objectives.',
    items: ['Delegation Visits', 'Investor Meets', 'CSR Showcases', 'Government Events', 'Exhibitions', 'Cultural Programs'],
    image: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=80',
  },
];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-24 sm:py-32 bg-[#0F0E0D] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16 sm:mb-20">
            <div className="space-y-4">
              <span className="block font-sans text-xs tracking-[0.3em] text-white/40 uppercase">
                03 / WHAT WE CRAFT
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-light uppercase leading-tight">
                Every Event Is <br className="hidden sm:block" />
                A Masterpiece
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
                          className={`font-serif text-xl sm:text-3xl font-light uppercase tracking-wide transition-all duration-500 ${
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
                  <h4 className="font-serif text-2xl text-white font-light uppercase tracking-wider">
                    {SERVICES[activeIndex].title}
                  </h4>
                </div>
              </div>

              <button
                onClick={scrollToContact}
                className="mt-6 w-full bg-white text-black text-xs font-sans tracking-[0.25em] font-semibold py-4 hover:bg-transparent hover:text-white border border-white transition-all duration-300 uppercase"
              >
                Start Your Event Journey
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
