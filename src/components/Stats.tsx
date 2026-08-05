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
      className="relative isolate overflow-hidden bg-black text-white"
    >
      <div className="mx-auto flex max-w-7xl items-center px-6 py-2 sm:px-12 sm:py-3">
        <div className="relative w-full">
          <div className="overflow-hidden pb-0.5 sm:pb-1">
            <h2
              className={`font-serif text-3xl font-bold leading-[0.95] tracking-[-0.035em] text-white transition-all delay-400 duration-1000 sm:text-5xl lg:text-6xl ${
                inView ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
              }`}
            >
              Elevating
            </h2>
          </div>
          <div className="overflow-hidden pb-0.5 sm:pb-1 sm:pl-[18%]">
            <h2
              className={`text-3xl font-light italic leading-[1.05] tracking-[-0.035em] text-white transition-all delay-600 duration-1000 sm:text-5xl lg:text-6xl ${
                inView ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
              }`}
              style={{ fontFamily: 'var(--font-cormorant), ui-serif, Georgia, serif' }}
            >
              Every Occasion
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
