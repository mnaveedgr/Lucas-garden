import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Check, Phone, Sprout } from 'lucide-react';
import { SERVICES, ServiceDetail } from '../data/servicesData';
import { COMPANY_INFO } from '../data/siteData';
import { UltraWorksSlider } from './UltraWorksSlider';
import { ReviewsCarousel } from './ReviewsCarousel';
import { ServiceAreasSection } from './ServiceAreasSection';
import { QuoteSection } from './QuoteSection';

interface ServicePageViewProps {
  service: ServiceDetail;
  onNavigateHome: () => void;
  onSelectService: (slug: string) => void;
}

export const ServicePageView: React.FC<ServicePageViewProps> = ({
  service,
  onNavigateHome,
  onSelectService,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [quoteSubject, setQuoteSubject] = useState(service.name);

  const scrollToQuote = (subject?: string) => {
    if (subject) setQuoteSubject(subject);
    document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* Service Hero Split */}
      <section className="bg-[#F6F7F4] border-b border-[#111A14]/10 py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center gap-2 text-xs sm:text-sm text-[#5C6B61]">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 font-medium text-[#1B7F46] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            <span aria-hidden="true">·</span>
            <span>Services</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#111A14] font-medium">{service.name}</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-center"
            >
              <p className="text-sm font-medium text-[#1B7F46] mb-3">
                {service.number}. Nottingham Specialist Service
              </p>
              <h1 className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold tracking-tight leading-[1.08] text-[#111A14]">
                {service.pageTitle}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#37463C] leading-relaxed">
                {service.heroIntro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToQuote(service.name)}
                  className="px-6 py-3.5 rounded-lg bg-[#1B7F46] hover:bg-[#156638] text-white text-sm sm:text-base font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  Request Free {service.name} Quote
                </button>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-[#111A14]/20 bg-white hover:bg-[#EEF1EC] text-[#111A14] text-sm sm:text-base font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#1B7F46]" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="h-full min-h-[320px] rounded-2xl overflow-hidden border border-[#111A14]/12 bg-[#E3E7DF] shadow-md">
                {!heroImgFailed ? (
                  <img
                    src={service.heroImage}
                    alt={service.pageTitle}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full lg:h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <Sprout className="w-10 h-10 text-[#1B7F46] mb-3" />
                    <span className="font-semibold text-[#111A14]">{service.name}</span>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Overview & Why Choose Us */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111A14]">
                {service.sectionHeading}
              </h2>
              <p className="mt-4 text-base text-[#37463C] leading-relaxed">
                {service.sectionParagraph}
              </p>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <h3 className="font-display text-xl font-bold text-[#111A14]">
                {service.whyChooseHeading}
              </h3>
              <div className="space-y-5">
                {service.whyChooseItems.map((item) => (
                  <div
                    key={item.title}
                    className="pb-5 border-b border-[#111A14]/10 last:border-b-0 last:pb-0"
                  >
                    <h4 className="font-semibold text-base text-[#111A14] mb-1.5">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[#4A594F] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Offerings Grid */}
      <section className="py-16 lg:py-20 bg-[#F6F7F4] border-t border-[#111A14]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111A14]">
              {service.offeringsHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.offerings.map((offering, index) => (
              <div
                key={offering.title}
                className="bg-white border border-[#111A14]/10 rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono text-xs text-[#1B7F46] font-semibold mb-3 tabular-nums">
                    {String(index + 1).padStart(2, '0')}.
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#111A14] mb-2">
                    {offering.title}
                  </h3>
                  <p className="text-sm text-[#4A594F] leading-relaxed">
                    {offering.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Benefits Row */}
          <div className="mt-14 pt-12 border-t border-[#111A14]/10">
            <h3 className="font-display text-2xl font-bold text-[#111A14] mb-8">
              {service.benefitsHeading}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {service.benefits.map((benefit) => (
                <div key={benefit.title} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#1B7F46]/12 text-[#1B7F46] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <div>
                    <h4 className="font-semibold text-base text-[#111A14]">
                      {benefit.title}
                    </h4>
                    <p className="mt-1 text-sm text-[#4A594F] leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How Our Process Works */}
      <section className="py-16 lg:py-20 bg-white border-t border-[#111A14]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111A14] mb-10">
            {service.processHeading}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.processSteps.map((step) => (
              <div
                key={step.step}
                className="p-6 rounded-2xl bg-[#F6F7F4] border border-[#111A14]/10"
              >
                <div className="font-mono text-2xl font-bold text-[#1B7F46] mb-3 tabular-nums">
                  {step.step}
                </div>
                <h3 className="font-display text-lg font-bold text-[#111A14] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#4A594F] leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service-Filtered Works Slider */}
      <UltraWorksSlider
        filterServiceSlug={service.slug}
        title={`Recent ${service.name} Works in Nottingham`}
        subtitle="Swipe or click through real projects completed by Lucas Gardening LTD across Nottingham."
        onRequestSimilarQuote={(cat) => scrollToQuote(cat)}
      />

      {/* Google Reviews */}
      <ReviewsCarousel />

      {/* Other Services Switcher */}
      <section className="py-14 bg-white border-t border-[#111A14]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#111A14] mb-6">
            Explore All Nottingham Gardening Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {SERVICES.map((item) => {
              const active = item.slug === service.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => onSelectService(item.slug)}
                  className={`p-4 rounded-xl border text-left transition-colors flex items-center justify-between gap-2 ${
                    active
                      ? 'bg-[#1B7F46] text-white border-[#1B7F46]'
                      : 'bg-[#F6F7F4] text-[#111A14] border-[#111A14]/10 hover:border-[#1B7F46]'
                  }`}
                >
                  <span className="text-sm font-semibold truncate">{item.name}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 opacity-75" />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Nottingham Areas */}
      <ServiceAreasSection
        onSelectArea={(area) => scrollToQuote(`${service.name} in ${area}`)}
      />

      {/* Quote Section */}
      <QuoteSection
        heading={service.quoteHeading}
        description={service.quoteDescription}
        prefilledSubject={quoteSubject}
      />
    </div>
  );
};
