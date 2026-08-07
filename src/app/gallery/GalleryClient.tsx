'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { GalleryItem } from '@/lib/db';

interface GalleryClientProps {
  initialItems: GalleryItem[];
}

const LOADER_SESSION_KEY = 'swk_gallery_loader_seen';

export default function GalleryClient({ initialItems }: GalleryClientProps) {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showLoader, setShowLoader] = useState(false);
  const [loaderGone, setLoaderGone] = useState(true);

  const categories = useMemo(
    () => ['ALL', ...Array.from(new Set(initialItems.map((i) => i.category).filter(Boolean)))],
    [initialItems]
  );

  const resolvedCategory = useMemo(() => {
    return activeCategory !== 'ALL' && !categories.includes(activeCategory) ? 'ALL' : activeCategory;
  }, [activeCategory, categories]);

  const visibleItems = useMemo(
    () =>
      resolvedCategory === 'ALL'
        ? initialItems
        : initialItems.filter((i) => i.category === resolvedCategory),
    [resolvedCategory, initialItems]
  );

  // Initial page loader — only the first visit this session
  useEffect(() => {
    let fadeTimer: number | undefined;

    const alreadySeen = sessionStorage.getItem(LOADER_SESSION_KEY) === '1';
    if (alreadySeen) return;

    const t = setTimeout(() => {
      setLoaderGone(false);
      setShowLoader(true);
    }, 0);

    const holdTimer = window.setTimeout(() => {
      sessionStorage.setItem(LOADER_SESSION_KEY, '1');
      setShowLoader(false);
      fadeTimer = window.setTimeout(() => setLoaderGone(true), 500);
    }, 1200);

    return () => {
      clearTimeout(t);
      window.clearTimeout(holdTimer);
      if (fadeTimer) window.clearTimeout(fadeTimer);
    };
  }, []);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const step = useCallback(
    (dir: 1 | -1) => {
      setLightboxIndex((prev) =>
        prev === null ? prev : (prev + dir + visibleItems.length) % visibleItems.length
      );
    },
    [visibleItems.length]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;

    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIndex, closeLightbox, step]);

  return (
    <div className="pt-20 bg-background">
      {!loaderGone && (
        <div
          aria-hidden={!showLoader}
          className={`fixed inset-0 z-[90] flex items-center justify-center bg-background transition-opacity duration-500 ease-out ${
            showLoader ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div className="text-center space-y-5">
            <img
              src="/swk-icon.png"
              alt=""
              className="mx-auto h-14 w-auto object-contain opacity-90"
            />
            <span className="block font-sans text-[10px] tracking-[0.4em] text-black/45 uppercase animate-pulse">
              Loading Archive
            </span>
          </div>
        </div>
      )}

      <section className="max-w-7xl mx-auto px-6 sm:px-12 pt-6 sm:pt-10 pb-5">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div>
              <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase mb-4">
                THE ARCHIVE
              </span>
              <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold text-black uppercase leading-[1.1] tracking-wide">
                Visual Narratives
              </h1>
            </div>
            <p className="font-sans text-sm text-black/70 font-light leading-relaxed max-w-md">
              A glimpse into the atmospheres, architectures, and details we construct, from
              candlelit receptions to full scale stage productions.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-12 pb-12 border-b border-black/5">
        <Reveal delay={100}>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-sans text-[10px] tracking-[0.25em] uppercase px-5 py-2.5 border transition-all duration-300 ${
                  resolvedCategory === cat
                    ? 'bg-black text-white border-black'
                    : 'bg-transparent text-black/60 border-black/15 hover:border-black hover:text-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-12 py-6 sm:py-8">
        <div key={resolvedCategory} className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {visibleItems.map((item, index) => (
            <Reveal key={item.id} delay={(index % 3) * 80} className="break-inside-avoid mb-6">
              <figure
                onClick={() => setLightboxIndex(index)}
                className="relative overflow-hidden group cursor-pointer border border-black/5"
              >
                <img
                  src={item.url}
                  alt={item.title || item.category || 'Gallery photo'}
                  className="w-full object-cover group-hover:scale-[1.04] transition-transform duration-[900ms] ease-out"
                />
                <figcaption className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                  <span className="font-sans text-[9px] tracking-[0.3em] text-white/70 uppercase mb-2 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    {item.category}
                  </span>
                  {item.title ? (
                    <h2 className="font-serif text-lg text-white font-bold uppercase tracking-wider translate-y-2 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                      {item.title}
                    </h2>
                  ) : null}
                </figcaption>
                <span className="absolute top-4 right-4 font-serif text-sm text-white/0 group-hover:text-white/60 transition-colors duration-500 select-none">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </figure>
            </Reveal>
          ))}
        </div>

        {visibleItems.length === 0 && (
          <div className="text-center py-24 text-black/40 font-sans text-xs uppercase tracking-widest">
            {initialItems.length === 0
              ? 'No gallery photos yet.'
              : 'No moments in this category yet.'}
          </div>
        )}
      </section>

      <section className="bg-black text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -bottom-20 -right-6 font-serif text-[14rem] leading-none font-bold text-white/[0.02] select-none pointer-events-none"
        >
          SwK
        </div>
        <div className="max-w-7xl mx-auto px-6 sm:px-12 py-8 sm:py-12 relative z-10 text-center">
          <Reveal>
            <span className="block font-sans text-xs tracking-[0.35em] text-white/50 uppercase mb-6">
              YOUR EVENT, OUR NEXT FRAME
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold uppercase leading-tight max-w-3xl mx-auto">
              Picture Your Occasion Here
            </h2>
            <div className="mt-10">
              <Link
                href="/contact"
                className="inline-block bg-white text-black text-xs font-sans tracking-[0.25em] font-semibold py-4 px-10 border border-white hover:bg-transparent hover:text-white transition-all duration-300 uppercase"
              >
                Start Planning
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {lightboxIndex !== null && visibleItems[lightboxIndex] && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-6 sm:p-12 animate-fade-in"
        >
          <button
            onClick={closeLightbox}
            className="absolute top-8 right-8 text-white/60 hover:text-white p-2 hover:bg-white/5 rounded-full transition-colors z-[110]"
            aria-label="Close lightbox"
          >
            <X size={24} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            className="absolute left-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-3 border border-white/10 bg-black/30 rounded-full transition-all z-[110]"
            aria-label="Previous image"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-3 border border-white/10 bg-black/30 rounded-full transition-all z-[110]"
            aria-label="Next image"
          >
            <ChevronRight size={20} />
          </button>

          <div className="max-w-5xl max-h-[85vh] flex flex-col items-center justify-center text-center space-y-5">
            <img
              src={visibleItems[lightboxIndex].url}
              alt={
                visibleItems[lightboxIndex].title ||
                visibleItems[lightboxIndex].category ||
                'Gallery photo'
              }
              className="max-h-[70vh] max-w-full object-contain border border-white/10"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="space-y-1">
              <span className="font-sans text-[10px] tracking-[0.3em] text-white/60 uppercase">
                {visibleItems[lightboxIndex].category}
              </span>
              {visibleItems[lightboxIndex].title ? (
                <h3 className="font-serif text-lg text-white font-bold tracking-wide uppercase">
                  {visibleItems[lightboxIndex].title}
                </h3>
              ) : null}
              <span className="block font-serif text-sm text-white/40 pt-1">
                {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(visibleItems.length).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
