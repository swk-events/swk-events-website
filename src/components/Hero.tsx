'use client';

import React, { useState, useEffect } from 'react';
import { Banner } from '@/lib/db';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroProps {
  initialBanners: Banner[];
}

export default function Hero({ initialBanners }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const banners = initialBanners;

  // Autoplay functionality
  useEffect(() => {
    if (banners.length <= 1) return;
    
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % banners.length);
    }, 6000); // 6 seconds per slide
    
    return () => clearInterval(interval);
  }, [banners.length]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % banners.length);
  };

  const scrollToContact = () => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const el = document.getElementById('services') || document.getElementById('events');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!banners || banners.length === 0) {
    return (
      <section id="home" className="relative h-screen w-full flex items-center justify-center bg-black text-white">
        <div className="text-center">
          <h1 className="font-serif text-4xl tracking-widest uppercase">SwK EVENT PLANNER</h1>
          <p className="font-sans text-xs tracking-widest text-white/60 mt-4 uppercase">Luxury Event Curators</p>
        </div>
      </section>
    );
  }

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden bg-black">
      {/* Slides */}
      {banners.map((banner, index) => {
        const isActive = index === activeIndex;
        return (
          <div
            key={banner.id}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {banner.type === 'video' ? (
              <video
                src={banner.url}
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover scale-[1.03] transition-transform duration-[6000ms] ease-out"
                style={{
                  transform: isActive ? 'scale(1.0)' : 'scale(1.05)'
                }}
              />
            ) : (
              <img
                src={banner.url}
                alt={banner.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[6000ms] ease-out"
                style={{
                  transform: isActive ? 'scale(1.0)' : 'scale(1.05)'
                }}
              />
            )}
            
            {/* Soft Dark Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-black/50 z-10" />

            {/* Slider Content Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center z-20 text-center px-6">
              <div className="max-w-4xl space-y-6">
                <span 
                  className={`block text-white/80 font-sans text-xs sm:text-sm font-light tracking-[0.4em] uppercase transition-all duration-1000 delay-300 ${
                    isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                >
                  {banner.subtitle || 'LUXURY EVENT CURATORS'}
                </span>
                
                <h1 
                  className={`text-white font-serif text-4xl sm:text-6xl md:text-7xl font-light tracking-wider leading-[1.1] transition-all duration-1000 delay-500 uppercase ${
                    isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                >
                  {banner.title}
                </h1>
                
                {/* Thin divider accent */}
                <div
                  className={`mx-auto h-[1px] bg-white/40 transition-all duration-1000 delay-600 ${
                    isActive ? 'w-24 opacity-100' : 'w-0 opacity-0'
                  }`}
                />

                <div 
                  className={`pt-6 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-700 ${
                    isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                >
                  <button
                    onClick={scrollToContact}
                    className="w-full sm:w-auto bg-white text-black text-xs font-sans tracking-[0.25em] font-semibold py-4 px-8 border border-white hover:bg-transparent hover:text-white transition-all duration-300 shadow-xl uppercase"
                  >
                    Start Your Event Journey
                  </button>
                  <button
                    onClick={scrollToServices}
                    className="w-full sm:w-auto bg-transparent text-white text-xs font-sans tracking-[0.25em] font-semibold py-4 px-8 border border-white/30 hover:border-white hover:bg-white/10 transition-all duration-300 uppercase"
                  >
                    View Our Work
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Slide Navigation Controls */}
      {banners.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            className="absolute left-6 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full border border-white/10 bg-black/25 text-white hover:bg-white hover:text-black transition-colors duration-300"
            aria-label="Previous slide"
          >
            <ChevronLeft size={20} />
          </button>
          
          <button
            onClick={handleNext}
            className="absolute right-6 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full border border-white/10 bg-black/25 text-white hover:bg-white hover:text-black transition-colors duration-300"
            aria-label="Next slide"
          >
            <ChevronRight size={20} />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex space-x-3">
            {banners.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-[3px] rounded-full transition-all duration-300 ${
                  index === activeIndex ? 'w-8 bg-white' : 'w-2 bg-white/40'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Slide Counter */}
          <div className="hidden sm:flex absolute bottom-10 right-10 z-30 items-baseline font-serif text-white select-none">
            <span className="text-2xl font-light">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>
            <span className="mx-2 text-white/40 text-sm">/</span>
            <span className="text-sm text-white/40">
              {String(banners.length).padStart(2, '0')}
            </span>
          </div>
        </>
      )}

      {/* Scroll-down hint */}
      <button
        onClick={scrollToServices}
        className="hidden sm:flex absolute bottom-10 left-10 z-30 flex-col items-center gap-3 text-white/70 hover:text-white transition-colors group"
        aria-label="Scroll down"
      >
        <span className="font-sans text-[9px] tracking-[0.35em] uppercase [writing-mode:vertical-lr]">
          Scroll
        </span>
        <span className="block w-[1px] h-10 bg-white/50 animate-scroll-hint" />
      </button>
    </section>
  );
}
