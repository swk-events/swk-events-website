'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import Reveal from '@/components/Reveal';

interface GalleryItem {
  id: string;
  url: string;
  category: string;
  title: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: '1',
    url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=80',
    category: 'RECEPTIONS',
    title: 'Crystal Glassware & Candlelight',
  },
  {
    id: '2',
    url: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1000&q=80',
    category: 'PRODUCTION',
    title: 'Keynote Stage Production',
  },
  {
    id: '3',
    url: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=1000&q=80',
    category: 'CULINARY',
    title: 'Bespoke Dessert Plating',
  },
  {
    id: '4',
    url: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1000&q=80',
    category: 'DESIGN',
    title: 'Cascading Floral Arches',
  },
  {
    id: '5',
    url: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=80',
    category: 'GALAS',
    title: 'Historic Hall Transformation',
  },
  {
    id: '6',
    url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=80',
    category: 'CELEBRATIONS',
    title: 'Bespoke Ambient Lighting',
  },
  {
    id: '7',
    url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=80',
    category: 'DESIGN',
    title: 'Al Fresco Table Settings',
  },
  {
    id: '8',
    url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=80',
    category: 'RECEPTIONS',
    title: 'Grand Ballroom Entrance',
  },
  {
    id: '9',
    url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80',
    category: 'PRODUCTION',
    title: 'Corporate Summit Staging',
  },
  {
    id: '10',
    url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1000&q=80',
    category: 'CELEBRATIONS',
    title: 'Open-Air Concert Evening',
  },
  {
    id: '11',
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
    category: 'GALAS',
    title: 'Golden Hour Ceremony',
  },
  {
    id: '12',
    url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
    category: 'CULINARY',
    title: 'Signature Long-Table Dining',
  },
];

const CATEGORIES = ['ALL', ...Array.from(new Set(GALLERY_ITEMS.map((i) => i.category)))];

export default function GalleryClient() {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(
    () =>
      activeCategory === 'ALL'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((i) => i.category === activeCategory),
    [activeCategory]
  );

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const step = useCallback(
    (dir: 1 | -1) => {
      setLightboxIndex((prev) =>
        prev === null ? prev : (prev + dir + visibleItems.length) % visibleItems.length
      );
    },
    [visibleItems.length]
  );

  // Lock scroll + keyboard navigation while lightbox is open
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
      {/* 1. Page Header */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 pt-16 sm:pt-24 pb-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div>
              <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase mb-4">
                THE ARCHIVE
              </span>
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold text-black uppercase leading-[1.05]">
                Visual <br />
                <span className="italic normal-case">Narratives</span>
              </h1>
            </div>
            <p className="font-sans text-sm text-black/70 font-light leading-relaxed max-w-md">
              A glimpse into the atmospheres, architectures, and details we construct — from
              candlelit receptions to full-scale stage productions.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 2. Category Filter */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 pb-12 border-b border-black/5">
        <Reveal delay={100}>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-sans text-[10px] tracking-[0.25em] uppercase px-5 py-2.5 border transition-all duration-300 ${
                  activeCategory === cat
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

      {/* 3. Masonry Grid */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 py-16 sm:py-20">
        <div key={activeCategory} className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {visibleItems.map((item, index) => (
            <Reveal key={item.id} delay={(index % 3) * 80} className="break-inside-avoid mb-6">
              <figure
                onClick={() => setLightboxIndex(index)}
                className="relative overflow-hidden group cursor-pointer border border-black/5"
              >
                <img
                  src={item.url}
                  alt={item.title}
                  loading="lazy"
                  className="w-full object-cover group-hover:scale-[1.04] transition-transform duration-[900ms] ease-out"
                />
                {/* Hover overlay */}
                <figcaption className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                  <span className="font-sans text-[9px] tracking-[0.3em] text-white/70 uppercase mb-2 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    {item.category}
                  </span>
                  <h2 className="font-serif text-lg text-white font-bold uppercase tracking-wider translate-y-2 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                    {item.title}
                  </h2>
                </figcaption>
                {/* Corner index */}
                <span className="absolute top-4 right-4 font-serif text-sm text-white/0 group-hover:text-white/60 transition-colors duration-500 select-none">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </figure>
            </Reveal>
          ))}
        </div>

        {visibleItems.length === 0 && (
          <div className="text-center py-24 text-black/40 font-sans text-xs uppercase tracking-widest">
            No moments in this category yet.
          </div>
        )}
      </section>

      {/* 4. CTA band */}
      <section className="bg-black text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -bottom-20 -right-6 font-serif text-[14rem] leading-none font-bold text-white/[0.02] select-none pointer-events-none"
        >
          SwK
        </div>
        <div className="max-w-7xl mx-auto px-6 sm:px-12 py-20 sm:py-28 relative z-10 text-center">
          <Reveal>
            <span className="block font-sans text-xs tracking-[0.35em] text-white/50 uppercase mb-6">
              YOUR EVENT, OUR NEXT FRAME
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold uppercase leading-tight max-w-3xl mx-auto">
              Picture your occasion <span className="italic normal-case">here</span>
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

      {/* Lightbox */}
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
              alt={visibleItems[lightboxIndex].title}
              className="max-h-[70vh] max-w-full object-contain border border-white/10"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="space-y-1">
              <span className="font-sans text-[10px] tracking-[0.3em] text-white/60 uppercase">
                {visibleItems[lightboxIndex].category}
              </span>
              <h3 className="font-serif text-lg text-white font-bold tracking-wide uppercase">
                {visibleItems[lightboxIndex].title}
              </h3>
              <span className="block font-serif text-sm text-white/40 pt-1">
                {String(lightboxIndex + 1).padStart(2, '0')} / {String(visibleItems.length).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
