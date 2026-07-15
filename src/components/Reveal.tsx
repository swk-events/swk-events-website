'use client';

import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  /** Delay in ms before the element reveals once visible */
  delay?: number;
  /** Direction the content slides in from. Defaults to bottom (slide up). */
  from?: 'bottom' | 'left' | 'right';
  className?: string;
}

/**
 * Wraps content and fades/slides it in when it scrolls into view.
 */
export default function Reveal({ children, delay = 0, from = 'bottom', className = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const directionClass =
    from === 'left' ? 'reveal-from-left' : from === 'right' ? 'reveal-from-right' : '';

  return (
    <div
      ref={ref}
      className={`reveal ${directionClass} ${visible ? 'reveal-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
