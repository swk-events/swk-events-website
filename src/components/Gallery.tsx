'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { GalleryItem, getFeaturedGalleryItems } from '@/lib/db';

interface GalleryProps {
  items: GalleryItem[];
}

export default function Gallery({ items }: GalleryProps) {
  const previewItems = getFeaturedGalleryItems(items);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightboxIndex]);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null || previewItems.length === 0) return;
    setLightboxIndex((prev) =>
      prev !== null && prev > 0 ? prev - 1 : previewItems.length - 1
    );
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null || previewItems.length === 0) return;
    setLightboxIndex((prev) =>
      prev !== null && prev < previewItems.length - 1 ? prev + 1 : 0
    );
  };

  return (
    <section id="gallery" className="py-10 sm:py-12 bg-background border-t border-black/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="space-y-4 mb-8 text-center lg:text-left">
          <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase">
            06 / GALLERY
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-black uppercase">
            Visual Narratives
          </h2>
          <p className="font-sans text-xs tracking-widest text-black/60 max-w-xl uppercase font-light leading-relaxed mx-auto lg:mx-0">
            A glimpse into the atmospheres, architectures, and details we construct.
          </p>
        </div>

        {previewItems.length === 0 ? (
          <div className="text-center py-16 text-black/40 font-sans text-xs uppercase tracking-widest">
            Gallery photos coming soon. Feature up to 6 photos in the admin panel.
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {previewItems.map((item, index) => (
              <div
                key={item.id}
                onClick={() => openLightbox(index)}
                className="break-inside-avoid relative overflow-hidden group cursor-pointer border border-black/5 mb-6"
              >
                <img
                  src={item.url}
                  alt={item.title || item.category || 'Gallery photo'}
                  className="w-full object-cover group-hover:scale-[1.03] transition-all duration-[800ms] ease-out"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                  <span className="font-sans text-[9px] tracking-[0.3em] text-white/70 uppercase mb-2">
                    {item.category}
                  </span>
                  {item.title ? (
                    <h4 className="font-serif text-lg text-white font-bold uppercase tracking-wider">
                      {item.title}
                    </h4>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-16 text-center">
          <Link
            href="/gallery"
            className="group inline-flex items-center gap-3 border border-black text-black text-xs font-sans tracking-[0.25em] font-semibold py-4 px-10 hover:bg-black hover:text-white transition-all duration-300 uppercase"
          >
            View Gallery
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {lightboxIndex !== null && previewItems[lightboxIndex] && (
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
            onClick={handlePrev}
            className="absolute left-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-3 border border-white/10 bg-black/30 rounded-full transition-all z-[110]"
            aria-label="Previous image"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-3 border border-white/10 bg-black/30 rounded-full transition-all z-[110]"
            aria-label="Next image"
          >
            <ChevronRight size={20} />
          </button>

          <div className="max-w-5xl max-h-[80vh] flex flex-col items-center justify-center text-center space-y-4">
            <img
              src={previewItems[lightboxIndex].url}
              alt={
                previewItems[lightboxIndex].title ||
                previewItems[lightboxIndex].category ||
                'Gallery photo'
              }
              className="max-h-[70vh] max-w-full object-contain border border-white/10"
              onClick={(e) => e.stopPropagation()}
            />

            <div className="space-y-1">
              <span className="font-sans text-[10px] tracking-[0.3em] text-white/60 uppercase">
                {previewItems[lightboxIndex].category}
              </span>
              {previewItems[lightboxIndex].title ? (
                <h3 className="font-serif text-lg text-white font-bold tracking-wide uppercase">
                  {previewItems[lightboxIndex].title}
                </h3>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
