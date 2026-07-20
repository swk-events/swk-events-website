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
      className="relative isolate min-h-[220px] overflow-hidden bg-black text-white sm:min-h-[340px]"
    >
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
