import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { GOOGLE_REVIEWS } from '../data/easylegalData';
import { ImageWithFallback } from './ImageWithFallback';

interface ReviewsSectionProps {
  onReviewClick: () => void;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ onReviewClick }) => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const scrollToSlide = (index: number) => {
    const clamped = Math.max(0, Math.min(GOOGLE_REVIEWS.length - 1, index));
    setActiveSlide(clamped);
    if (sliderRef.current) {
      const card = sliderRef.current.querySelector<HTMLElement>('.snap-start');
      const cardWidth = card?.offsetWidth || 380;
      sliderRef.current.scrollTo({
        left: (cardWidth + 24) * clamped,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-16 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center font-extrabold text-lg text-slate-900">
              G
            </div>
            <div>
              <div className="flex items-center gap-2 text-amber-500 text-sm">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-slate-900 font-extrabold text-base tracking-tight">
                  4.9 / 5.0
                </span>
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                Berdasarkan 700+ ulasan terverifikasi pengusaha Indonesia
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            <button
              type="button"
              onClick={onReviewClick}
              className="text-xs font-bold text-slate-700 hover:text-brand bg-white px-4 py-2.5 rounded-xl border border-slate-200 shadow-sm transition cursor-pointer"
            >
              Beri Ulasan di Google
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Ulasan sebelumnya"
                onClick={() => scrollToSlide(activeSlide - 1)}
                className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 flex items-center justify-center transition shadow-sm active:scale-95 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Ulasan berikutnya"
                onClick={() => scrollToSlide(activeSlide + 1)}
                className="w-10 h-10 rounded-full border border-brand bg-brand hover:bg-brand-hover text-white flex items-center justify-center transition shadow-md active:scale-95 cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 pt-1 no-scrollbar"
        >
          {GOOGLE_REVIEWS.map((review) => (
            <div
              key={review.name}
              className="snap-start flex-shrink-0 w-full sm:w-[380px] lg:w-[400px] bg-white p-6 rounded-2xl border border-slate-200 shadow-soft shadow-card-hover flex flex-col justify-between transition"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-amber-400 gap-0.5">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-brand bg-brand-light px-2.5 py-0.5 rounded-full border border-brand/20">
                    Verified Client
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic mb-6">
                  {review.quote}
                </p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <ImageWithFallback
                  src={review.avatar}
                  alt={`Avatar Klien ${review.name}`}
                  className="w-10 h-10 rounded-full object-cover border-2 border-brand/20"
                  fallbackText={review.name[0]}
                />
                <div>
                  <div className="text-xs font-bold text-slate-900">{review.name}</div>
                  <div className="text-[11px] text-slate-400">{review.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between mt-4 px-1">
          <div className="flex items-center gap-2">
            {GOOGLE_REVIEWS.map((r, i) => (
              <button
                key={r.name}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => scrollToSlide(i)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  activeSlide === i
                    ? 'w-6 bg-brand'
                    : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-slate-400 inline-flex items-center gap-1">
            <ArrowRight className="w-3 h-3 text-brand" />
            Geser untuk melihat testimoni lainnya
          </span>
        </div>
      </div>
    </section>
  );
};
