import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Sprout } from 'lucide-react';

const REASONS = [
  {
    number: '01',
    title: 'Local Expertise',
    description:
      'Knowledge of Nottingham gardens and soil conditions ensures healthy, long-lasting results suited to local weather patterns.',
  },
  {
    number: '02',
    title: 'Professional and Reliable',
    description:
      'Fully insured up to £1,000,000, experienced, and equipped teams who arrive on time and leave every path neat and tidy.',
  },
  {
    number: '03',
    title: 'Tailored Solutions',
    description:
      'Customized garden care, clearance, fencing, and landscaping services built for both residential homes and commercial properties.',
  },
];

export const WhyChooseSection: React.FC<{ onRequestQuote: () => void }> = ({
  onRequestQuote,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="py-16 lg:py-24 bg-white border-t border-[#111A14]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Portrait Image */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="h-full min-h-[360px] rounded-2xl overflow-hidden border border-[#111A14]/10 bg-[#E3E7DF]">
              {!imgFailed ? (
                <img
                  src="./assets/aistudio/pexels-ana-dolidze-70590853-27331106-1637x2048_77a0ced3.webp"
                  alt="Timber garden gate and fencing craftsmanship in Nottingham"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full lg:h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Sprout className="w-10 h-10 text-[#1B7F46]" />
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Reasons */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#1B7F46] mb-2">
              Trusted Local Craftsmanship
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111A14]">
              Why Choose Lucas Gardening LTD?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#4A594F] leading-relaxed">
              We combine skill with a passion for creating beautiful gardens. Our attention to detail ensures every project exceeds expectations.
            </p>

            <div className="mt-8 divide-y divide-[#111A14]/10 border-y border-[#111A14]/10">
              {REASONS.map((reason) => (
                <div key={reason.number} className="py-5 flex items-start gap-4">
                  <span className="font-mono text-sm font-semibold text-[#1B7F46] pt-0.5 tabular-nums shrink-0">
                    {reason.number}.
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#111A14] flex items-center gap-2">
                      <span>{reason.title}</span>
                      <CheckCircle2 className="w-4 h-4 text-[#1B7F46]" />
                    </h3>
                    <p className="mt-1 text-sm sm:text-base text-[#4A594F] leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRequestQuote}
                className="px-6 py-3.5 rounded-lg bg-[#1B7F46] hover:bg-[#156638] text-white text-sm sm:text-base font-semibold transition-colors"
              >
                Get Your Free Quote
              </button>
              <span className="text-sm text-[#5C6B61]">
                Friendly, honest pricing with no hidden fees
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
