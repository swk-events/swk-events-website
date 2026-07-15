'use client';

import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryItem {
  id: string;
  url: string;
  category: string;
  aspect: string;
  title: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: '1',
    url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    category: 'RECEPTION',
    aspect: 'aspect-[3/4]',
    title: 'Crystal Glassware & Candlelight'
  },
  {
    id: '2',
    url: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80',
    category: 'PRODUCTION',
    aspect: 'aspect-[4/3]',
    title: 'Keynote Stage Production'
  },
  {
    id: '3',
    url: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=800&q=80',
    category: 'CULINARY',
    aspect: 'aspect-[1/1]',
    title: 'Bespoke Dessert Plating'
  },
  {
    id: '4',
    url: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=800&q=80',
    category: 'DESIGN',
    aspect: 'aspect-[3/4]',
    title: 'Cascading Floral Arches'
  },
  {
    id: '5',
    url: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80',
    category: 'GALAS',
    aspect: 'aspect-[4/3]',
    title: 'Historic Hall Transformation'
  },
  {
    id: '6',
    url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80',
    category: 'CELEBRATIONS',
    aspect: 'aspect-[1/1]',
    title: 'Bespoke Ambient Lighting'
  },
  {
    id: '7',
    url: 'https://images.unsplash.com/photo-1505232458729-26417ff63bc0?auto=format&fit=crop&w=800&q=80',
    category: 'DESIGN',
    aspect: 'aspect-[3/4]',
    title: 'Al Fresco Table Settings'
  },
  {
    id: '8',
    url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
    category: 'RECEPTION',
    aspect: 'aspect-[4/3]',
    title: 'Grand Ballroom Entrance'
  }
];

export default function Gallery() {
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
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : GALLERY_ITEMS.length - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev < GALLERY_ITEMS.length - 1 ? prev + 1 : 0));
  };

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-[#C5BBB3] border-t border-black/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Section Header */}
        <div className="space-y-4 mb-20 text-center lg:text-left">
          <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase">
            03 / GALLERY
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-black uppercase">
            Visual Narratives
          </h2>
          <p className="font-sans text-xs tracking-widest text-black/60 max-w-xl uppercase font-light leading-relaxed mx-auto lg:mx-0">
            A glimpse into the atmospheres, architectures, and details we construct.
          </p>
        </div>

        {/* Masonry Columns Layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_ITEMS.map((item, index) => (
            <div
              key={item.id}
              onClick={() => openLightbox(index)}
              className="break-inside-avoid relative overflow-hidden group cursor-pointer border border-black/5 mb-6"
            >
              {/* Image */}
              <img
                src={item.url}
                alt={item.title}
                className="w-full object-cover group-hover:scale-[1.03] transition-all duration-[800ms] ease-out"
                loading="lazy"
              />
              
              {/* Luxury Minimal Hover Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                <span className="font-sans text-[9px] tracking-[0.3em] text-white/70 uppercase mb-2">
                  {item.category}
                </span>
                <h4 className="font-serif text-lg text-white font-light uppercase tracking-wider">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox / Slider Dialog */}
      {lightboxIndex !== null && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-6 sm:p-12 animate-fade-in"
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-8 right-8 text-white/60 hover:text-white p-2 hover:bg-white/5 rounded-full transition-colors z-[110]"
            aria-label="Close lightbox"
          >
            <X size={24} />
          </button>

          {/* Prev Control */}
          <button
            onClick={handlePrev}
            className="absolute left-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-3 border border-white/10 bg-black/30 rounded-full transition-all z-[110]"
            aria-label="Previous image"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Next Control */}
          <button
            onClick={handleNext}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-3 border border-white/10 bg-black/30 rounded-full transition-all z-[110]"
            aria-label="Next image"
          >
            <ChevronRight size={20} />
          </button>

          {/* Active Image Containment */}
          <div className="max-w-5xl max-h-[80vh] flex flex-col items-center justify-center text-center space-y-4">
            <img
              src={GALLERY_ITEMS[lightboxIndex].url}
              alt={GALLERY_ITEMS[lightboxIndex].title}
              className="max-h-[70vh] max-w-full object-contain border border-white/10"
              onClick={(e) => e.stopPropagation()} // Prevent click propagation closing modal
            />
            
            <div className="space-y-1">
              <span className="font-sans text-[10px] tracking-[0.3em] text-white/60 uppercase">
                {GALLERY_ITEMS[lightboxIndex].category}
              </span>
              <h3 className="font-serif text-lg text-white font-light tracking-wide uppercase">
                {GALLERY_ITEMS[lightboxIndex].title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
