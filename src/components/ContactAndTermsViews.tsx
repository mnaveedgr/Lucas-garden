import React from 'react';
import { ArrowLeft, Phone, Mail, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, TERMS_SECTIONS } from '../data/siteData';
import { QuoteSection } from './QuoteSection';
import { ServiceAreasSection } from './ServiceAreasSection';

export const ContactPageView: React.FC<{ onNavigateHome: () => void }> = ({
  onNavigateHome,
}) => {
  return (
    <div>
      <section className="bg-[#F6F7F4] py-12 lg:py-16 border-b border-[#111A14]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center gap-2 text-xs sm:text-sm text-[#5C6B61]">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 font-medium text-[#1B7F46] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            <span aria-hidden="true">·</span>
            <span className="text-[#111A14] font-medium">Contact Us</span>
          </div>

          <h1 className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold tracking-tight text-[#111A14]">
            Contact Lucas Gardening LTD
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#4A594F] max-w-2xl">
            Need a Gardener in Nottingham? Get in touch today for a FREE quote and let us take care of your garden. Simply send us pictures of your garden or waste, or give us a call.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href={COMPANY_INFO.phoneHref}
              className="p-5 rounded-2xl bg-white border border-[#111A14]/10 hover:border-[#1B7F46] transition-colors"
            >
              <Phone className="w-5 h-5 text-[#1B7F46] mb-3" />
              <div className="text-xs text-[#5C6B61]">Phone</div>
              <div className="mt-1 font-semibold text-base text-[#111A14] tabular-nums">
                {COMPANY_INFO.phoneDisplay}
              </div>
            </a>

            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="p-5 rounded-2xl bg-white border border-[#111A14]/10 hover:border-[#1B7F46] transition-colors"
            >
              <Mail className="w-5 h-5 text-[#1B7F46] mb-3" />
              <div className="text-xs text-[#5C6B61]">E-mail</div>
              <div className="mt-1 font-semibold text-sm sm:text-base text-[#111A14] break-all">
                {COMPANY_INFO.email}
              </div>
            </a>

            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-white border border-[#111A14]/10 hover:border-[#1B7F46] transition-colors"
            >
              <MessageCircle className="w-5 h-5 text-[#1B7F46] mb-3" />
              <div className="text-xs text-[#5C6B61]">WhatsApp</div>
              <div className="mt-1 font-semibold text-base text-[#111A14]">
                Send Garden Photos
              </div>
            </a>

            <div className="p-5 rounded-2xl bg-white border border-[#111A14]/10">
              <MapPin className="w-5 h-5 text-[#1B7F46] mb-3" />
              <div className="text-xs text-[#5C6B61]">Address</div>
              <div className="mt-1 font-semibold text-sm text-[#111A14]">
                {COMPANY_INFO.address}
              </div>
            </div>
          </div>
        </div>
      </section>

      <QuoteSection
        heading="Request a Quote"
        description="Get your free quote now! Simply send us pictures of your waste or garden work using the form, or give us a call."
      />

      <ServiceAreasSection />
    </div>
  );
};

export const TermsPageView: React.FC<{
  onNavigateHome: () => void;
  onNavigateContact: () => void;
}> = ({ onNavigateHome, onNavigateContact }) => {
  return (
    <section className="py-12 lg:py-20 bg-[#F6F7F4]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
          <span className="text-[#111A14] font-medium">Terms &amp; Conditions</span>
        </div>

        <div className="bg-white border border-[#111A14]/10 rounded-2xl p-6 sm:p-10 lg:p-12">
          <div className="pb-8 border-b border-[#111A14]/10">
            <div className="flex items-center gap-2 text-xs font-medium text-[#1B7F46] mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Company Number {COMPANY_INFO.companyNumber} · England &amp; Wales</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111A14]">
              Terms &amp; Conditions – Lucas Gardening Ltd
            </h1>
          </div>

          <div className="mt-8 space-y-8">
            {TERMS_SECTIONS.map((sec) => (
              <article
                key={sec.number}
                className="pb-7 border-b border-[#111A14]/8 last:border-b-0 last:pb-0"
              >
                <h2 className="font-display text-xl font-bold text-[#111A14] mb-3">
                  {sec.number}. {sec.title}
                </h2>
                <ul className="space-y-2 text-sm sm:text-base text-[#37463C] leading-relaxed">
                  {sec.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1B7F46] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-[#111A14]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-sm text-[#4A594F]">
              Questions about our terms or £1,000,000 public liability insurance?
            </div>
            <button
              type="button"
              onClick={onNavigateContact}
              className="px-5 py-2.5 rounded-lg bg-[#1B7F46] hover:bg-[#156638] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
