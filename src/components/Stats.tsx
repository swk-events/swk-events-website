'use client';

import React, { useEffect, useRef, useState } from 'react';

export default function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate min-h-[220px] overflow-hidden text-white sm:min-h-[340px]"
    >
      {/* Full-bleed background image */}
      <div
        className={`absolute inset-0 -z-20 overflow-hidden transition-[clip-path] duration-[1400ms] ease-out ${
          inView ? '[clip-path:inset(0_0_0_0)]' : '[clip-path:inset(0_0_0_100%)]'
        }`}
      >
        <img
          src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1920&q=90"
          alt=""
          aria-hidden="true"
          className={`h-full w-full object-cover transition-transform duration-[1800ms] ease-out ${
            inView ? 'scale-100' : 'scale-110'
          }`}
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* The seam draws vertically after the image opens. */}
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 left-[42%] hidden w-px origin-top bg-white/20 transition-transform delay-500 duration-1000 sm:block ${
          inView ? 'scale-y-100' : 'scale-y-0'
        }`}
      />

      <div className="mx-auto flex min-h-[220px] max-w-7xl items-center px-6 py-8 sm:min-h-[340px] sm:px-12 sm:py-14">
        <div className="relative w-full">
          <div className="overflow-hidden pb-2 sm:pb-4">
            <h2
              className={`font-serif text-5xl font-bold leading-[0.95] tracking-[-0.035em] text-white transition-all delay-400 duration-1000 sm:text-7xl lg:text-[6.5rem] ${
                inView ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
              }`}
            >
              Elevating
            </h2>
          </div>
          <div className="overflow-hidden pb-2 sm:pb-4 sm:pl-[18%]">
            <h2
              className={`font-serif text-5xl font-light italic leading-[1.05] tracking-[-0.035em] text-white transition-all delay-600 duration-1000 sm:text-7xl lg:text-[6.5rem] ${
                inView ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
              }`}
            >
              Every Occasion
            </h2>
          </div>
        </div>
      </div>

      <span
        aria-hidden="true"
        className={`absolute bottom-5 right-6 font-serif text-[10px] tracking-[0.3em] text-white/40 transition-opacity delay-1000 duration-700 sm:right-12 ${
          inView ? 'opacity-100' : 'opacity-0'
        }`}
      >
        EST. 2005
      </span>
    </section>
  );
}
