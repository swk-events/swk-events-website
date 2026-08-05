'use client';

import React from 'react';
import Reveal from './Reveal';
import diwaliStageImage from '../assets/images/event-day-management.png';
import aboutImage from '../assets/images/table.jpg';

export default function About() {
  return (
    <section id="about" className="bg-background">
      {/* 1. Main Brand Story Section */}
      <div className="py-5 px-6 sm:py-12 sm:px-12 max-w-7xl mx-auto border-b border-black/5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Story/Copy */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
            <div className="space-y-3">
              <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase">
                01 / THE STUDIO
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-black leading-tight uppercase">
                About <br />
                <span className="normal-case">SwK</span> Events
              </h2>
            </div>
            
            <p className="font-serif text-lg sm:text-xl text-black/90 font-light italic leading-relaxed">
              &ldquo;We transform vision into unforgettable experiences, ensuring a smooth and stress free journey for our clients.&rdquo;
            </p>
            
            <div className="space-y-6 font-sans text-sm text-black/75 leading-relaxed font-light">
              <p>
                SwK Event Planner is a Dubai based premier event management company specializing in delivering exceptional events with precision, creativity, and flawless execution. Led by founder <strong>Suzan Kouli</strong>, who brings over 20 years of industry experience, our studio has successfully managed events of every scale, from intimate celebrations to large scale corporate productions.
              </p>
              <p>
                Our core strength lies in providing complete end-to-end event solutions. Rather than coordinating multiple vendors, you work with a single experienced team that manages every aspect of the event, encompassing concept development, budgeting, venue sourcing, vendor coordination, production, installation, and post event dismantling.
              </p>
            </div>
            
            {/* Minimal Stat Panel */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-black/10">
              <div>
                <span className="block font-serif text-3xl font-light text-black">20+</span>
                <span className="block font-sans text-[10px] tracking-widest text-black/50 uppercase mt-1">Years of Craft</span>
              </div>
              <div>
                <span className="block font-serif text-3xl font-light text-black">Dubai</span>
                <span className="block font-sans text-[10px] tracking-widest text-black/50 uppercase mt-1">Global Base</span>
              </div>
              <div>
                <span className="block font-serif text-3xl font-light text-black">End-to-End</span>
                <span className="block font-sans text-[10px] tracking-widest text-black/50 uppercase mt-1">Full Direction</span>
              </div>
            </div>
          </div>
          
          {/* Right Column: Editorial image composition */}
          <div className="lg:col-span-6 mt-8 sm:mt-10 lg:mt-0">
            <div className="relative mx-auto w-full max-w-[520px]">
              {/* Offset architectural frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 top-8 bottom-8 left-8 border border-black/10 sm:left-10"
              />

              {/* Primary portrait image */}
              <Reveal from="right" className="relative z-10 ml-0 mr-6 mt-8 sm:mr-10 sm:mt-10">
                <div className="overflow-hidden border border-black/10 bg-neutral-200">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={aboutImage.src}
                      alt="Elegant event table styling by SwK"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </Reveal>

              {/* Secondary landscape inset */}
              <Reveal from="left" delay={120} className="absolute -bottom-6 left-6 z-20 w-[62%] sm:-bottom-8 sm:left-10 sm:w-[58%]">
                <div className="border-[6px] border-background bg-background shadow-[0_18px_40px_rgba(0,0,0,0.12)]">
                  <div className="aspect-[5/4] overflow-hidden border border-black/10">
                    <img
                      src={diwaliStageImage.src}
                      alt="Grand event venue produced by SwK"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out hover:scale-[1.04]"
                    />
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Space for the overlapping inset on mobile */}
            <div className="h-10 sm:h-14" aria-hidden="true" />
          </div>
          
        </div>
      </div>

      {/* 2. Last Minute Promise Section */}
      <div className="py-6 px-4 sm:py-10 sm:px-12 max-w-7xl mx-auto border-b border-black/5">
        <div className="bg-black/5 border border-black/15 p-6 sm:p-16 max-w-5xl mx-auto relative overflow-hidden">
          {/* Faint luxury background lettering */}
          <div className="absolute right-4 bottom-4 font-serif text-[8rem] font-bold text-black/[0.03] select-none pointer-events-none">
            Promise
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
            <div className="md:col-span-4">
              <span className="block font-sans text-[10px] tracking-[0.25em] text-black/55 uppercase mb-2">
                THE SIGNATURE PLEDGE
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-black leading-tight uppercase tracking-wider">
                Last Minute <br />
                Promise
              </h3>
            </div>
            
            <div className="md:col-span-8 space-y-4">
              <p className="font-serif text-lg text-black/90 font-light italic leading-relaxed">
                &ldquo;Because great events aren&apos;t defined by how much time you have. They&apos;re defined by how well they&apos;re delivered.&rdquo;
              </p>
              <p className="font-sans text-xs sm:text-sm text-black/75 font-light leading-relaxed">
                The Last Minute Promise is more than our ability to respond quickly. It&apos;s our commitment to reliability, flexibility, and excellence. No matter the scale, complexity, or timeframe, we approach every project with the same dedication to creating experiences that exceed expectations and leave lasting impressions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
