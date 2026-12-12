import React from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import { SERVICE_AREAS } from '../data/siteData';

interface ServiceAreasSectionProps {
  heading?: string;
  onSelectArea?: (area: string) => void;
}

export const ServiceAreasSection: React.FC<ServiceAreasSectionProps> = ({
  heading = 'Service Areas in Nottingham',
  onSelectArea,
}) => {
  return (
    <section className="py-16 lg:py-20 bg-white border-t border-[#111A14]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#1B7F46] mb-2">
              Local Coverage
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#111A14]">
              {heading}
            </h2>
            <p className="mt-3 text-base text-[#4A594F] leading-relaxed">
              We proudly serve residential homes and commercial properties across Nottingham and neighbouring suburbs.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-[#111A14]/10 border border-[#111A14]/10 rounded-xl overflow-hidden">
              {SERVICE_AREAS.map((area) => (
                <button
                  key={area}
                  type="button"
                  onClick={() => onSelectArea?.(area)}
                  className="group bg-white hover:bg-[#F4F7F3] px-4 py-3.5 text-left flex items-center justify-between gap-2 transition-colors"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <MapPin className="w-3.5 h-3.5 text-[#1B7F46] shrink-0" />
                    <span className="text-sm font-medium text-[#111A14] truncate">
                      {area}
                    </span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#5C6B61] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
