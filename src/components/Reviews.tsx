'use client';

import React, { useState, useEffect } from 'react';
import { Review } from '@/lib/db';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

interface ReviewsProps {
  reviews: Review[];
}

export default function Reviews({ reviews }: ReviewsProps) {
  // Only display approved reviews
  const approvedReviews = reviews.filter((r) => r.approved);

  const [page, setPage] = useState(0);
  const [perPage, setPerPage] = useState(3);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => {
      setPerPage(mq.matches ? 3 : 1);
      setPage(0);
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const totalPages = Math.max(1, Math.ceil(approvedReviews.length / perPage));
  const currentPage = Math.max(0, Math.min(page, totalPages - 1));

  // Auto-advance every 5s; pause while hovering or when only one page
  useEffect(() => {
    if (paused || totalPages <= 1) return;
    const id = window.setInterval(() => {
      setPage((prev) => {
        const next = prev + 1;
        return next >= totalPages ? 0 : next;
      });
    }, 5000);
    return () => window.clearInterval(id);
  }, [paused, totalPages]);

  const goPrev = () => setPage((prev) => {
    const prevPage = prev - 1;
    return prevPage < 0 ? totalPages - 1 : prevPage;
  });

  const goNext = () => setPage((prev) => {
    const nextPage = prev + 1;
    return nextPage >= totalPages ? 0 : nextPage;
  });

  const visibleReviews = approvedReviews.slice(currentPage * perPage, currentPage * perPage + perPage);

  return (
    <section
      id="reviews"
      className="py-10 sm:py-12 bg-background border-t border-black/5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-6 sm:mb-8">
          <div className="space-y-4 text-center lg:text-left">
            <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase">
              07 / TESTIMONIALS
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-black uppercase">
              Client Perspectives
            </h2>
            <p className="font-sans text-xs tracking-widest text-black/60 max-w-xl uppercase font-light leading-relaxed mx-auto lg:mx-0">
              Endorsements from our corporate partners and luxury clientele.
            </p>
          </div>

          {approvedReviews.length > perPage && (
            <div className="flex items-center justify-center lg:justify-end gap-3">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous reviews"
                className="w-11 h-11 border border-black/20 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="font-serif text-sm text-black/50 tabular-nums min-w-[3.5rem] text-center">
                {String(currentPage + 1).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next reviews"
                className="w-11 h-11 border border-black/20 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>

        {approvedReviews.length === 0 ? (
          <div className="text-center py-12 text-black/40 font-sans text-xs uppercase tracking-widest">
            No testimonials loaded.
          </div>
        ) : (
          <div className="relative">
            <div
              key={`${currentPage}-${perPage}`}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 animate-fade-in"
            >
              {visibleReviews.map((review) => (
                <article
                  key={review.id}
                  className="border border-black/10 p-8 sm:p-10 flex flex-col justify-between space-y-8 bg-black/2.5 hover:bg-black/5 transition-colors duration-500 min-h-[280px]"
                >
                  <div className="flex space-x-1">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        size={13}
                        className={
                          idx < review.rating
                            ? 'fill-black text-black'
                            : 'text-black/20'
                        }
                      />
                    ))}
                  </div>

                  <p className="font-serif text-base sm:text-lg text-black/90 font-light leading-relaxed italic">
                    &ldquo;{review.text}&rdquo;
                  </p>

                  <div className="pt-4 border-t border-black/5">
                    <span className="block font-sans text-[10px] tracking-[0.2em] text-black/60 uppercase">
                      — {review.company}
                    </span>
                  </div>
                </article>
              ))}

              {/* Keep desktop row height even when fewer than 3 remain on last page */}
              {perPage === 3 &&
                visibleReviews.length < 3 &&
                Array.from({ length: 3 - visibleReviews.length }).map((_, i) => (
                  <div key={`spacer-${i}`} className="hidden lg:block" aria-hidden="true" />
                ))}
            </div>

            {approvedReviews.length > perPage && (
              <div className="flex justify-center gap-2 mt-10">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setPage(i)}
                    aria-label={`Go to review page ${i + 1}`}
                    className={`h-[3px] rounded-full transition-all duration-300 ${
                      i === currentPage ? 'w-8 bg-black' : 'w-2 bg-black/25 hover:bg-black/50'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
