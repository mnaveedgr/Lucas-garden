import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Sprout } from 'lucide-react';
import { SERVICES } from '../data/servicesData';

interface ServicesBentoSectionProps {
  onSelectService: (slug: string) => void;
}

export const ServicesBentoSection: React.FC<ServicesBentoSectionProps> = ({
  onSelectService,
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="services" className="py-16 lg:py-24 bg-[#F6F7F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-sm font-medium text-[#1B7F46] mb-2">
            Tailored to Nottingham’s Climate &amp; Soil
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111A14]">
            Our Gardening Services in Nottingham
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4A594F] leading-relaxed">
            From regular lawn mowing and hedge shaping to full garden clearances, fencing, and landscaping—click any service for detailed process steps and project photos.
          </p>
        </div>

        {/* Asymmetric Bento Grid across 10 Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {SERVICES.map((srv, idx) => {
            // Make marquee services wider for dynamic asymmetric rhythm
            const isFeatured = idx === 0 || idx === 3 || idx === 6 || idx === 9;
            const spanClass = isFeatured ? 'lg:col-span-6' : 'lg:col-span-3';

            return (
              <motion.button
                key={srv.slug}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.04, 0.24),
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => onSelectService(srv.slug)}
                className={`${spanClass} group text-left bg-white border border-[#111A14]/10 hover:border-[#1B7F46] rounded-2xl overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7F46]`}
              >
                <div className={`relative w-full ${isFeatured ? 'h-56 sm:h-64' : 'h-48'} bg-[#E3E7DF] overflow-hidden`}>
                  {!failedImages[srv.slug] ? (
                    <img
                      src={srv.heroImage}
                      alt={srv.name}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [srv.slug]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#E4EBE2]">
                      <Sprout className="w-8 h-8 text-[#1B7F46]" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-xs font-semibold text-[#1B7F46] tabular-nums">
                        {srv.number}.
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#5C6B61] group-hover:text-[#1B7F46] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#111A14] group-hover:text-[#1B7F46] transition-colors">
                      {srv.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#4A594F] leading-relaxed">
                      {srv.shortDesc}
                    </p>
                  </div>

                  <div className="text-xs font-semibold text-[#1B7F46]">
                    View service details
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
