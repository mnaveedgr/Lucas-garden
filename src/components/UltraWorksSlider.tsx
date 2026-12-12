import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, X, MapPin, ArrowUpRight, Sprout } from 'lucide-react';
import { RECENT_WORKS, GalleryItem } from '../data/siteData';

interface UltraWorksSliderProps {
  filterServiceSlug?: string;
  title?: string;
  subtitle?: string;
  onRequestSimilarQuote: (serviceName: string) => void;
}

const FILTER_OPTIONS = [
  { label: 'All Works', value: 'all' },
  { label: 'Grass Cutting', value: 'grass-cutting' },
  { label: 'Hedge Trimming', value: 'hedge-trimming' },
  { label: 'Fencing', value: 'fencing-contractors' },
  { label: 'Clearance', value: 'overgrown-garden-clearance' },
  { label: 'Turf & Landscaping', value: 'turf-landscaping' },
];

export const UltraWorksSlider: React.FC<UltraWorksSliderProps> = ({
  filterServiceSlug,
  title = 'Our Recent Works',
  subtitle = 'Real garden transformations completed across Nottingham by our team.',
  onRequestSimilarQuote,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>(filterServiceSlug ? 'service' : 'all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setSelectedFilter(filterServiceSlug ? 'service' : 'all');
    setCurrentIndex(0);
  }, [filterServiceSlug]);

  const items = useMemo(() => {
    if (selectedFilter === 'service' && filterServiceSlug) {
      const exact = RECENT_WORKS.filter((item) => item.serviceSlug === filterServiceSlug);
      return exact.length >= 2 ? exact : RECENT_WORKS;
    }
    if (selectedFilter === 'all') return RECENT_WORKS;
    if (selectedFilter === 'turf-landscaping') {
      return RECENT_WORKS.filter((item) =>
        ['turf-laying', 'landscaping-services', 'gravel-and-small-paving', 'planters', 'garden-maintenance', 'tree-surgery'].includes(
          item.serviceSlug
        )
      );
    }
    return RECENT_WORKS.filter((item) => item.serviceSlug === selectedFilter);
  }, [selectedFilter, filterServiceSlug]);

  const safeIndex = items.length > 0 ? currentIndex % items.length : 0;

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  // Visible trio indices for ultra 3-panel perspective slider
  const visibleSlides = useMemo(() => {
    if (items.length === 0) return [];
    if (items.length === 1) return [{ item: items[0], position: 'center' as const, index: 0 }];
    if (items.length === 2) {
      return [
        { item: items[safeIndex], position: 'center' as const, index: safeIndex },
        { item: items[(safeIndex + 1) % 2], position: 'right' as const, index: (safeIndex + 1) % 2 },
      ];
    }
    const prevIdx = (safeIndex - 1 + items.length) % items.length;
    const nextIdx = (safeIndex + 1) % items.length;
    return [
      { item: items[prevIdx], position: 'left' as const, index: prevIdx },
      { item: items[safeIndex], position: 'center' as const, index: safeIndex },
      { item: items[nextIdx], position: 'right' as const, index: nextIdx },
    ];
  }, [items, safeIndex]);

  const activeItem = items[safeIndex];

  return (
    <section id="recent-works" className="py-16 lg:py-24 bg-[#EEF1EC] border-y border-[#111A14]/8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-medium text-[#1B7F46] mb-2">
              Nottingham Project Showcase
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111A14]">
              {title}
            </h2>
            <p className="mt-2.5 text-base text-[#4A594F] max-w-2xl">{subtitle}</p>
          </div>

          {!filterServiceSlug && (
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-[#111A14]/10 rounded-xl">
              {FILTER_OPTIONS.map((opt) => {
                const active = selectedFilter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      setSelectedFilter(opt.value);
                      setCurrentIndex(0);
                    }}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#1B7F46] text-white'
                        : 'text-[#37463C] hover:bg-[#F1F4EF] hover:text-[#111A14]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Ultra Perspective Slider Stage */}
        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            {visibleSlides.map(({ item, position, index }) => {
              const isCenter = position === 'center';
              return (
                <motion.div
                  key={`${item.id}-${position}`}
                  layout
                  initial={{ opacity: 0.65, scale: isCenter ? 0.96 : 0.9 }}
                  animate={{
                    opacity: isCenter ? 1 : 0.72,
                    scale: isCenter ? 1 : 0.94,
                  }}
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => {
                    if (isCenter) {
                      setLightboxItem(item);
                    } else {
                      setCurrentIndex(index);
                    }
                  }}
                  className={`cursor-pointer group relative rounded-2xl overflow-hidden bg-white border transition-all ${
                    isCenter
                      ? 'lg:col-span-6 border-[#111A14]/15 shadow-lg z-10'
                      : 'hidden lg:block lg:col-span-3 border-[#111A14]/10 hover:opacity-95'
                  }`}
                >
                  <div className={`relative w-full ${isCenter ? 'aspect-square sm:aspect-[4/3]' : 'aspect-square'} bg-[#E3E7DF]`}>
                    {!brokenImages[item.id] ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#E4EBE2] to-[#D1DDD0]">
                        <Sprout className="w-10 h-10 text-[#1B7F46] mb-3" />
                        <span className="font-semibold text-sm text-[#111A14]">
                          {item.title}
                        </span>
                      </div>
                    )}

                    {/* Subtle bottom overlay on active slide */}
                    {isCenter && (
                      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-[#0B1710]/90 via-[#0B1710]/55 to-transparent text-white flex items-end justify-between gap-4">
                        <div className="min-w-0">
                          <div className="text-xs text-[#9CE7BA] font-medium mb-1">
                            {item.category} · {item.location}
                          </div>
                          <h3 className="font-display text-lg sm:text-xl font-semibold truncate">
                            {item.title}
                          </h3>
                        </div>
                        <span className="w-9 h-9 rounded-lg bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center shrink-0 group-hover:bg-[#1B7F46] group-hover:border-[#1B7F46] transition-colors">
                          <Maximize2 className="w-4 h-4 text-white" />
                        </span>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Caption & Controls Bar */}
          {activeItem && (
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[#111A14]/10">
              <div className="max-w-2xl">
                <p className="text-sm sm:text-base text-[#37463C]">{activeItem.caption}</p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <span className="font-mono text-xs text-[#5C6B61] tabular-nums">
                  {String(safeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous project"
                    onClick={prevSlide}
                    className="w-11 h-11 rounded-lg bg-white border border-[#111A14]/15 hover:border-[#1B7F46] hover:text-[#1B7F46] flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project"
                    onClick={nextSlide}
                    className="w-11 h-11 rounded-lg bg-white border border-[#111A14]/15 hover:border-[#1B7F46] hover:text-[#1B7F46] flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Thumbnail Strip Selector */}
          <div className="mt-5 flex items-center gap-2.5 overflow-x-auto pb-2">
            {items.map((item, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={`thumb-${item.id}`}
                  type="button"
                  aria-label={`Select project: ${item.title}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`relative w-16 h-16 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                    active
                      ? 'border-[#1B7F46] scale-105'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Project Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#111A14]/15"
            >
              <div className="relative bg-[#111A14] max-h-[65vh] flex items-center justify-center overflow-hidden">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[65vh] w-auto object-contain"
                />
                <button
                  type="button"
                  aria-label="Close project preview"
                  onClick={() => setLightboxItem(null)}
                  className="absolute top-3 right-3 w-10 h-10 rounded-lg bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#5C6B61] mb-1">
                    <span>{lightboxItem.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#1B7F46]" />
                      {lightboxItem.location}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#111A14]">
                    {lightboxItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#4A594F]">{lightboxItem.caption}</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const cat = lightboxItem.category;
                    setLightboxItem(null);
                    onRequestSimilarQuote(cat);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1B7F46] hover:bg-[#156638] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>Quote Similar Work</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
