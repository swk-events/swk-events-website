'use client';

import React, { useEffect, useRef, useState } from 'react';

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  sub: string;
}

const STATS: StatItem[] = [
  { value: 20, suffix: '+', label: 'Years of Experience', sub: 'Crafting flawless events' },
  { value: 500, suffix: '+', label: 'Events Delivered', sub: 'Executed with precision' },
  { value: 150, suffix: '+', label: 'Corporate Clients', sub: 'Trusted partnerships' },
  { value: 98, suffix: '%', label: 'Client Retention', sub: 'They come back to us' },
];

function Counter({ target, suffix, start }: { target: number; suffix: string; start: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    const duration = 1800;
    const startTime = performance.now();
    let frame: number;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // ease-out cubic for a satisfying deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, target]);

  return (
    <span className="font-serif text-5xl sm:text-6xl font-light text-white tabular-nums">
      {count}
      <span className="text-white/60">{suffix}</span>
    </span>
  );
}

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
    <section ref={sectionRef} className="bg-[#0A0A0A] text-white relative overflow-hidden">
      {/* Faded oversized brand mark */}
      <img
        src="/swk-icon-white.png"
        alt=""
        aria-hidden="true"
        className="absolute -right-16 top-1/2 -translate-y-1/2 w-[22rem] sm:w-[28rem] max-w-none opacity-[0.06] select-none pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 py-20 sm:py-28 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-14">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`space-y-3 ${i !== 0 ? 'lg:border-l lg:border-white/10 lg:pl-10' : ''}`}
            >
              <Counter target={stat.value} suffix={stat.suffix} start={inView} />
              <div>
                <span className="block font-sans text-[11px] tracking-[0.25em] text-white uppercase font-semibold">
                  {stat.label}
                </span>
                <span className="block font-sans text-[10px] tracking-widest text-white/45 uppercase mt-1 font-light">
                  {stat.sub}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
