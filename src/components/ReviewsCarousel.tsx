import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { GOOGLE_REVIEWS, COMPANY_INFO, ReviewItem } from '../data/siteData';

const ReviewCard: React.FC<{ review: ReviewItem }> = ({ review }) => {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.text.length > 170;

  return (
    <article className="bg-white border border-[#111A14]/10 rounded-2xl p-6 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-[#1B7F46]/12 text-[#1B7F46] font-semibold text-sm flex items-center justify-center shrink-0">
              {review.initials}
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-sm text-[#111A14] truncate">
                {review.author}
              </h3>
              <p className="text-xs text-[#5C6B61]">{review.timeAgo}</p>
            </div>
          </div>

          <span className="text-xs font-semibold text-[#5C6B61] shrink-0">Google</span>
        </div>

        <div className="flex items-center gap-0.5 mb-3" aria-label={`${review.rating} out of 5 stars`}>
          {Array.from({ length: review.rating }).map((_, idx) => (
            <Star
              key={idx}
              className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]"
            />
          ))}
        </div>

        <p className="text-sm text-[#37463C] leading-relaxed">
          {isLong && !expanded ? `${review.text.slice(0, 165)}…` : review.text}
        </p>
      </div>

      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-3 text-left text-xs font-semibold text-[#1B7F46] hover:underline w-fit"
        >
          {expanded ? 'Show less' : 'Read more'}
        </button>
      )}
    </article>
  );
};

export const ReviewsCarousel: React.FC = () => {
  const [pageIndex, setPageIndex] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(GOOGLE_REVIEWS.length / perPage);

  const visibleReviews = GOOGLE_REVIEWS.slice(
    pageIndex * perPage,
    pageIndex * perPage + perPage
  );

  return (
    <section className="py-16 lg:py-24 bg-[#F6F7F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Summary Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-[#111A14]/10">
          <div>
            <p className="text-sm font-medium text-[#1B7F46] mb-2">
              Verified Nottingham Client Feedback
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111A14]">
              Trusted by Homeowners Across Nottingham
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5 bg-white border border-[#111A14]/10 rounded-xl px-5 py-3.5">
            <div>
              <div className="text-xs font-bold tracking-wider text-[#111A14]">
                {COMPANY_INFO.googleRatingLabel}
              </div>
              <div className="flex items-center gap-0.5 mt-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
                ))}
              </div>
            </div>

            <div className="h-8 w-px bg-[#111A14]/10" />

            <div className="text-sm text-[#37463C] tabular-nums">
              Based on <strong className="text-[#111A14]">{COMPANY_INFO.googleReviewCount} reviews</strong> on{' '}
              <strong className="text-[#111A14]">Google</strong>
            </div>
          </div>
        </div>

        {/* 3-Card Animated Review Grid */}
        <motion.div
          key={pageIndex}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {visibleReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </motion.div>

        {/* Carousel Controls */}
        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Show review page ${idx + 1}`}
                onClick={() => setPageIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  pageIndex === idx ? 'w-8 bg-[#1B7F46]' : 'w-2 bg-[#111A14]/20 hover:bg-[#111A14]/40'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous reviews"
              onClick={() => setPageIndex((p) => (p - 1 + totalPages) % totalPages)}
              className="w-11 h-11 rounded-lg bg-white border border-[#111A14]/15 hover:border-[#1B7F46] hover:text-[#1B7F46] flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Next reviews"
              onClick={() => setPageIndex((p) => (p + 1) % totalPages)}
              className="w-11 h-11 rounded-lg bg-white border border-[#111A14]/15 hover:border-[#1B7F46] hover:text-[#1B7F46] flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
