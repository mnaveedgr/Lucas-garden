import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Pause, Play, Star, ShieldCheck, MapPin, Phone } from 'lucide-react';
import { HERO_SLIDES, COMPANY_INFO } from '../data/siteData';

interface HeroUltraSliderProps {
  onSelectService: (slug: string) => void;
  onScrollToQuote: () => void;
}

export const HeroUltraSlider: React.FC<HeroUltraSliderProps> = ({
  onSelectService,
  onScrollToQuote,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [direction, setDirection] = useState(1);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});

  const goTo = useCallback(
    (nextIndex: number, dir: number) => {
      setDirection(dir);
      setActiveIndex((nextIndex + HERO_SLIDES.length) % HERO_SLIDES.length);
    },
    []
  );

  const handleNext = useCallback(() => {
    goTo(activeIndex + 1, 1);
  }, [activeIndex, goTo]);

  const handlePrev = useCallback(() => {
    goTo(activeIndex - 1, -1);
  }, [activeIndex, goTo]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section className="relative bg-[#0E1E15] text-white overflow-hidden">
      {/* Main Hero Slider Canvas */}
      <div className="relative min-h-[600px] lg:min-h-[680px] flex items-center">
        <AnimatePresence initial={false} custom={direction} mode="sync">
          <motion.div
            key={currentSlide.id}
            custom={direction}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            {!failedSlides[currentSlide.id] ? (
              <img
                key={`img-${currentSlide.id}`}
                src={currentSlide.image}
                alt={currentSlide.headline}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedSlides((prev) => ({ ...prev, [currentSlide.id]: true }))
                }
                className="w-full h-full object-cover animate-kenburns"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#163524] via-[#0F241B] to-[#09140E]" />
            )}

            {/* Measured Multi-Stop Scrim for >7:1 AA/AAA Text Contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#09150E]/92 via-[#0D1E15]/75 to-[#0D1E15]/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09150E]/85 via-transparent to-[#09150E]/30" />
          </motion.div>
        </AnimatePresence>

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="text-xs sm:text-sm font-medium tracking-wide text-[#8CE2AE] mb-4">
                    {currentSlide.kicker}
                  </p>

                  <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-white max-w-3xl">
                    {currentSlide.headline}
                  </h1>

                  <p className="mt-5 text-base sm:text-lg text-[#D7E2DA] leading-relaxed max-w-2xl">
                    {currentSlide.subtext}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        if (currentSlide.targetServiceSlug) {
                          onSelectService(currentSlide.targetServiceSlug);
                        } else {
                          onScrollToQuote();
                        }
                      }}
                      className="px-6 py-3.5 rounded-lg bg-[#1B7F46] hover:bg-[#219553] text-white text-sm sm:text-base font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E1E15]"
                    >
                      {currentSlide.ctaLabel}
                    </button>

                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-white/25 bg-white/10 hover:bg-white/15 text-white text-sm sm:text-base font-medium backdrop-blur-sm transition-colors whitespace-nowrap shrink-0 tabular-nums"
                    >
                      <Phone className="w-4 h-4 text-[#8CE2AE]" />
                      <span>Call {COMPANY_INFO.phonePretty}</span>
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Ultra Slider Controls & Slide Selector */}
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end gap-5">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  aria-label="Previous slide"
                  onClick={handlePrev}
                  className="w-11 h-11 rounded-lg border border-white/25 bg-black/30 hover:bg-white/15 backdrop-blur-sm flex items-center justify-center text-white transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label={isPlaying ? 'Pause hero slider' : 'Play hero slider'}
                  onClick={() => setIsPlaying((p) => !p)}
                  className="w-11 h-11 rounded-lg border border-white/25 bg-black/30 hover:bg-white/15 backdrop-blur-sm flex items-center justify-center text-white transition-colors"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  aria-label="Next slide"
                  onClick={handleNext}
                  className="w-11 h-11 rounded-lg border border-white/25 bg-black/30 hover:bg-white/15 backdrop-blur-sm flex items-center justify-center text-white transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Slide Progress Selectors */}
              <div className="w-full max-w-xs grid grid-cols-4 gap-2">
                {HERO_SLIDES.map((slide, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      aria-label={`Show slide ${idx + 1}: ${slide.headline}`}
                      onClick={() => goTo(idx, idx > activeIndex ? 1 : -1)}
                      className="group text-left py-1 focus-visible:outline-none"
                    >
                      <div className="font-mono text-[11px] tabular-nums text-white/75 group-hover:text-white mb-1.5">
                        0{idx + 1}
                      </div>
                      <div className="h-[3px] w-full bg-white/25 rounded-full overflow-hidden">
                        {active ? (
                          <motion.div
                            key={`prog-${activeIndex}-${isPlaying}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: isPlaying ? 1 : 0.45 }}
                            transition={{
                              duration: isPlaying ? 6.2 : 0.25,
                              ease: 'linear',
                            }}
                            className="h-full bg-[#4ADE80] origin-left"
                          />
                        ) : (
                          <div className="h-full w-0" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Trust Bar Anchored Below Hero Split */}
      <div className="relative z-10 border-t border-white/12 bg-[#0A160F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          <div className="py-4 pr-4 flex items-center gap-3">
            <Star className="w-5 h-5 text-[#FBBF24] fill-[#FBBF24] shrink-0" />
            <div>
              <div className="text-sm font-semibold text-white tabular-nums">
                EXCELLENT · 180 Reviews
              </div>
              <div className="text-xs text-[#A3B8AB]">Verified Google Customer Rating</div>
            </div>
          </div>

          <div className="py-4 px-0 lg:px-5 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#4ADE80] shrink-0" />
            <div>
              <div className="text-sm font-semibold text-white tabular-nums">
                £1,000,000 Insured
              </div>
              <div className="text-xs text-[#A3B8AB]">Public Liability Protection</div>
            </div>
          </div>

          <div className="py-4 px-0 lg:px-5 flex items-center gap-3">
            <MapPin className="w-5 h-5 text-[#4ADE80] shrink-0" />
            <div>
              <div className="text-sm font-semibold text-white tabular-nums">
                21 Nottingham Areas
              </div>
              <div className="text-xs text-[#A3B8AB]">NG Postcodes &amp; Surrounds</div>
            </div>
          </div>

          <div className="py-4 pl-0 lg:pl-5 flex items-center gap-3">
            <Phone className="w-5 h-5 text-[#4ADE80] shrink-0" />
            <div>
              <div className="text-sm font-semibold text-white tabular-nums">
                {COMPANY_INFO.phoneDisplay}
              </div>
              <div className="text-xs text-[#A3B8AB]">Free No-Obligation Quotes</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
