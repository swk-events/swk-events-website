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
      className="relative isolate min-h-[300px] overflow-hidden bg-[#120e0c] text-white sm:min-h-[340px]"
    >
      {/* Right-hand image aperture */}
      <div
        className={`absolute inset-y-0 right-0 -z-20 w-full overflow-hidden transition-[clip-path] duration-[1400ms] ease-out sm:w-[58%] ${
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
        <div className="absolute inset-0 bg-[#25130b]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#120e0c] via-[#120e0c]/40 to-black/10 sm:from-[#120e0c]/70" />
      </div>

      {/* The seam draws vertically after the image opens. */}
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 left-[42%] hidden w-px origin-top bg-white/30 transition-transform delay-500 duration-1000 sm:block ${
          inView ? 'scale-y-100' : 'scale-y-0'
        }`}
      />

      <div className="mx-auto flex min-h-[300px] max-w-7xl items-center px-6 py-12 sm:min-h-[340px] sm:px-12 sm:py-14">
        <div className="relative w-full">
          <div
            className={`mb-5 flex items-center gap-4 transition-all delay-300 duration-700 ${
              inView ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
            }`}
          >
            <span className="font-sans text-[9px] font-medium uppercase tracking-[0.35em] text-white/60">
              The <span className="normal-case">SwK</span> Standard
            </span>
            <span
              aria-hidden="true"
              className={`h-px bg-white/40 transition-[width] delay-700 duration-700 ${
                inView ? 'w-16' : 'w-0'
              }`}
            />
          </div>

          <div className="overflow-hidden pb-4">
            <h2
              className={`font-serif text-5xl font-bold leading-[0.95] tracking-[-0.035em] text-white transition-all delay-400 duration-1000 sm:text-7xl lg:text-[6.5rem] ${
                inView ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
              }`}
            >
              Elevating
            </h2>
          </div>
          <div className="overflow-hidden pb-4 sm:pl-[18%]">
            <h2
              className={`font-serif text-5xl font-light italic leading-[1.05] tracking-[-0.035em] text-white transition-all delay-600 duration-1000 sm:text-7xl lg:text-[6.5rem] ${
                inView ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
              }`}
            >
              Every Occasion
            </h2>
          </div>

          <p
            className={`mt-5 max-w-xs font-sans text-[9px] font-light uppercase leading-relaxed tracking-[0.22em] text-white/55 transition-all delay-[900ms] duration-700 sm:ml-[18%] ${
              inView ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
            }`}
          >
            Thoughtfully designed. Flawlessly delivered.
          </p>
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
