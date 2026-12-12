import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { SERVICES } from '../data/servicesData';
import { ActiveRoute } from './Navbar';

interface FooterProps {
  onNavigate: (route: ActiveRoute, scrollToId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#0A160F] text-[#C8D6CC] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & About */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate({ type: 'home' })}
              className="flex items-center gap-3 text-left"
            >
              <img
                src={COMPANY_INFO.logo}
                alt="Lucas Gardening LTD"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover bg-white border border-white/20"
              />
              <span className="font-display text-lg font-bold text-white">
                Lucas Gardening LTD
              </span>
            </button>
            <p className="text-sm text-[#A5B7AC] leading-relaxed">
              {COMPANY_INFO.aboutSummary}
            </p>
            <p className="font-mono text-xs text-[#819689] tabular-nums">
              Company number: {COMPANY_INFO.companyNumber}
            </p>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Gardening Services
            </h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {SERVICES.map((srv) => (
                <button
                  key={srv.slug}
                  type="button"
                  onClick={() => onNavigate({ type: 'service', slug: srv.slug })}
                  className="text-left text-[#A5B7AC] hover:text-white transition-colors truncate"
                >
                  {srv.name}
                </button>
              ))}
            </div>
          </div>

          {/* Contact & Quick Links */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white">
              Contact &amp; Information
            </h3>
            <div className="space-y-2.5 text-sm">
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-center gap-2.5 text-[#A5B7AC] hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#4ADE80] shrink-0" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2.5 text-[#A5B7AC] hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#4ADE80] shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <div className="flex items-start gap-2.5 text-[#A5B7AC]">
                <MapPin className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-sm font-medium">
              <button
                type="button"
                onClick={() => onNavigate({ type: 'home' })}
                className="text-[#C8D6CC] hover:text-white transition-colors"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'contact' })}
                className="text-[#C8D6CC] hover:text-white transition-colors"
              >
                Contact
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'terms' })}
                className="text-[#C8D6CC] hover:text-white transition-colors"
              >
                Terms &amp; Condition
              </button>
              <a
                href={COMPANY_INFO.facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C8D6CC] hover:text-white transition-colors"
              >
                Facebook
              </a>
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8CE2AE] hover:text-white transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#819689]">
          <p>
            © {new Date().getFullYear()} Lucas Gardening Ltd. All rights reserved.
          </p>
          <p>
            Need a Gardener in Nottingham? Get in touch today for a FREE quote.
          </p>
        </div>
      </div>
    </footer>
  );
};
