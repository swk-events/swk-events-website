'use client';

import React from 'react';
import { Review } from '@/lib/db';
import { Star } from 'lucide-react';

interface ReviewsProps {
  reviews: Review[];
}

export default function Reviews({ reviews }: ReviewsProps) {
  // Only display approved reviews
  const approvedReviews = reviews.filter((r) => r.approved);

  return (
    <section id="reviews" className="py-24 sm:py-32 bg-[#C5BBB3] border-t border-black/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Section Header */}
        <div className="space-y-4 mb-20 text-center lg:text-left">
          <span className="block font-sans text-xs tracking-[0.3em] text-black/50 uppercase">
            07 / TESTIMONIALS
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-black uppercase">
            Client Perspectives
          </h2>
          <p className="font-sans text-xs tracking-widest text-black/60 max-w-xl uppercase font-light leading-relaxed mx-auto lg:mx-0">
            Endorsements from our corporate partners and luxury clientele.
          </p>
        </div>

        {approvedReviews.length === 0 ? (
          <div className="text-center py-12 text-black/40 font-sans text-xs uppercase tracking-widest">
            No testimonials loaded.
          </div>
        ) : (
          /* Grid Layout for Reviews */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {approvedReviews.map((review) => (
              <div
                key={review.id}
                className="border border-black/10 p-8 sm:p-10 flex flex-col justify-between space-y-8 bg-black/2.5 hover:bg-black/5 transition-colors duration-500"
              >
                {/* Stars Indicator */}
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

                {/* Review Text */}
                <p className="font-serif text-base sm:text-lg text-black/90 font-light leading-relaxed italic">
                  &ldquo;{review.text}&rdquo;
                </p>

                {/* Company info */}
                <div className="pt-4 border-t border-black/5">
                  <span className="block font-sans text-[10px] tracking-[0.2em] text-black/60 uppercase">
                    — {review.company}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
