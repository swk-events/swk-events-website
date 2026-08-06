'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Banner } from '@/lib/db';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroProps {
  initialBanners: Banner[];
}

/** Title case for hero copy (CMS titles are often stored in ALL CAPS). */
function toTitleCase(value: string) {
  return value
    .toLowerCase()
    .replace(/\b([a-z])/g, (char) => char.toUpperCase())
    .replace(/\bSwk\b/g, 'SwK');
}

/**
 * Hero sequence:
 * 1. Video sits flush at viewport top (top: 0, full h-dvh)
 * 2. Black mask covers until the active video can play
 * 3. Mask fades out, then video.play() runs
 */
export default function Hero({ initialBanners }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [maskGone, setMaskGone] = useState(false);
  const [uiReady, setUiReady] = useState(false);
  const banners = initialBanners;
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const introDoneRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const finishIntroAndPlay = (video?: HTMLVideoElement | null) => {
    if (introDoneRef.current) {
      if (video) void video.play().catch(() => undefined);
      return;
    }
    introDoneRef.current = true;

    // Fade the mask first…
    setMaskGone(true);

    // …then start playback after the fade, then show UI
    const playTimer = window.setTimeout(() => {
      if (video) void video.play().catch(() => undefined);
      const uiTimer = window.setTimeout(() => setUiReady(true), 200);
      timersRef.current.push(uiTimer);
    }, 650);
    timersRef.current.push(playTimer);
  };

  // Pin scroll to top and wait for the first video (or skip mask for image-only hero)
  useEffect(() => {
    window.scrollTo(0, 0);
    clearTimers();
    introDoneRef.current = false;

    let cancelled = false;

    // Defer state updates to prevent React 19 synchronous setState warnings
    const t = setTimeout(() => {
      setMaskGone(false);
      setUiReady(false);

      const first = banners[0];
      if (!first) return;

      if (first.type !== 'video') {
        setMaskGone(true);
        setUiReady(true);
        introDoneRef.current = true;
        return;
      }

      let attempts = 0;

      const tryReveal = () => {
        if (cancelled || introDoneRef.current) return;
        const video = videoRefs.current[0];

        if (!video) {
          if (attempts++ < 40) {
            timersRef.current.push(window.setTimeout(tryReveal, 50));
          } else {
            // Give up on waiting for the element — don't leave a permanent black screen
            finishIntroAndPlay(null);
          }
          return;
        }

        const reveal = () => {
          if (cancelled) return;
          finishIntroAndPlay(video);
        };

        if (video.readyState >= 3) {
          reveal();
          return;
        }

        const onCanPlay = () => {
          video.removeEventListener('canplay', onCanPlay);
          video.removeEventListener('loadeddata', onCanPlay);
          reveal();
        };

        video.addEventListener('canplay', onCanPlay);
        video.addEventListener('loadeddata', onCanPlay);

        // Safety: never stay masked longer than 2.5s
        timersRef.current.push(
          window.setTimeout(() => {
            video.removeEventListener('canplay', onCanPlay);
            video.removeEventListener('loadeddata', onCanPlay);
            reveal();
          }, 2500)
        );
      };

      tryReveal();
    }, 0);

    return () => {
      cancelled = true;
      clearTimeout(t);
      clearTimers();
    };
    // Only run the intro once when banners first load
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [banners]);

  // Keep the active video playing; pause others
  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === activeIndex && banners[index]?.type === 'video') {
        if (maskGone) void video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    });
  }, [activeIndex, banners, maskGone]);

  // Slide autoplay after intro
  useEffect(() => {
    if (banners.length <= 1 || !maskGone) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [banners.length, maskGone]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % banners.length);
  };

  const scrollToServices = () => {
    const el = document.getElementById('services') || document.getElementById('events');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  if (!banners || banners.length === 0) {
    return (
      <section id="home" className="relative h-dvh w-full flex items-center justify-center bg-black text-white">
        <div className="text-center">
          <h1 className="font-serif text-4xl tracking-wide">
            <span className="normal-case">SwK</span> Event Planner
          </h1>
          <p className="font-sans text-xs tracking-widest text-white/60 mt-4">Luxury Event Curators</p>
        </div>
      </section>
    );
  }

  return (
    <section id="home" className="relative top-0 h-dvh w-full overflow-hidden bg-black">
      {banners.map((banner, index) => {
        const isActive = index === activeIndex;
        return (
          <div
            key={banner.id}
            className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {banner.type === 'video' ? (
              <video
                ref={(el) => {
                  videoRefs.current[index] = el;
                }}
                src={banner.url}
                muted
                loop
                playsInline
                preload="auto"
                // Paused until mask fades on first load; later slides autoplay via effect
                className="absolute top-0 left-0 w-full h-full object-cover object-center"
              />
            ) : (
              <img
                src={banner.url}
                alt={banner.title}
                className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-[5000ms] ease-out"
                style={{ transform: isActive ? 'scale(1)' : 'scale(1.05)' }}
              />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/35 to-black/45 z-10" />

            <div
              className={`absolute inset-0 flex flex-col items-center justify-center z-20 text-center px-6 transition-opacity duration-700 ${
                isActive && uiReady ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="max-w-4xl space-y-6">
                <span
                  className={`block text-white/80 font-sans text-xs sm:text-sm font-light tracking-[0.4em] uppercase transition-all duration-1000 delay-300 ${
                    isActive && uiReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                >
                  {banner.subtitle || 'Luxury Event Curators'}
                </span>

                <h1
                  className={`text-white font-serif text-4xl sm:text-6xl md:text-7xl tracking-wide leading-[1.1] transition-all duration-1000 delay-500 ${
                    isActive && uiReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                >
                  {toTitleCase(banner.title)}
                </h1>

                <div
                  className={`mx-auto h-[1px] bg-white/40 transition-all duration-1000 delay-600 ${
                    isActive && uiReady ? 'w-24 opacity-100' : 'w-0 opacity-0'
                  }`}
                />

                <div
                  className={`pt-6 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-700 ${
                    isActive && uiReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                >
                  <Link
                    href="/contact"
                    className="w-full sm:w-auto text-center bg-white text-black text-xs font-sans tracking-[0.25em] font-semibold py-4 px-8 border border-white hover:bg-transparent hover:text-white transition-all duration-300 shadow-xl uppercase"
                  >
                    Start Your Event Journey
                  </Link>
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

      {/* Intro mask: full viewport, fades once video is ready, then play starts */}
      <div
        aria-hidden="true"
        className={`absolute top-0 left-0 z-40 h-full w-full bg-black pointer-events-none transition-opacity duration-[650ms] ease-out ${
          maskGone ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {banners.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            className={`absolute left-6 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full border border-white/10 bg-black/25 text-white hover:bg-white hover:text-black transition-all duration-300 ${
              uiReady ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            aria-label="Previous slide"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={handleNext}
            className={`absolute right-6 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full border border-white/10 bg-black/25 text-white hover:bg-white hover:text-black transition-all duration-300 ${
              uiReady ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            aria-label="Next slide"
          >
            <ChevronRight size={20} />
          </button>

          <div
            className={`absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex space-x-3 transition-opacity duration-500 ${
              uiReady ? 'opacity-100' : 'opacity-0'
            }`}
          >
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

          <div
            className={`hidden sm:flex absolute bottom-10 right-10 z-30 items-baseline font-serif text-white select-none transition-opacity duration-500 ${
              uiReady ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="text-2xl font-light">{String(activeIndex + 1).padStart(2, '0')}</span>
            <span className="mx-2 text-white/40 text-sm">/</span>
            <span className="text-sm text-white/40">{String(banners.length).padStart(2, '0')}</span>
          </div>
        </>
      )}

      <button
        onClick={scrollToServices}
        className={`hidden sm:flex absolute bottom-10 left-10 z-30 flex-col items-center gap-3 text-white/70 hover:text-white transition-all group ${
          uiReady ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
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
