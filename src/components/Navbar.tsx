import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { COMPANY_INFO } from '../data/siteData';
import { SERVICES } from '../data/servicesData';

export type ActiveRoute =
  | { type: 'home' }
  | { type: 'service'; slug: string }
  | { type: 'contact' }
  | { type: 'terms' };

interface NavbarProps {
  route: ActiveRoute;
  onNavigate: (route: ActiveRoute, scrollToId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ route, onNavigate }) => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleLinkClick = (target: ActiveRoute, scrollToId?: string) => {
    setServicesOpen(false);
    setMobileOpen(false);
    onNavigate(target, scrollToId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F6F7F4]/92 backdrop-blur-md border-b border-[#111A14]/10">
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#1B7F46] origin-left z-50 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean Brand Lockup */}
        <button
          type="button"
          onClick={() => handleLinkClick({ type: 'home' })}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7F46] rounded-md py-1"
        >
          <img
            src={COMPANY_INFO.logo}
            alt="Lucas Gardening LTD"
            referrerPolicy="no-referrer"
            className="w-8 h-8 rounded-full object-cover border border-[#111A14]/15 bg-white"
          />
          <span className="font-display text-lg font-bold tracking-tight text-[#111A14]">
            Lucas Gardening LTD
          </span>
        </button>

        {/* Zone 2: Concise single-line text navigation links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#37463C]">
          <button
            type="button"
            onClick={() => handleLinkClick({ type: 'home' })}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1B7F46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7F46] rounded ${
              route.type === 'home' ? 'text-[#1B7F46] font-semibold' : ''
            }`}
          >
            Home
          </button>

          {/* Services Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`flex items-center gap-1 whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1B7F46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7F46] rounded ${
                route.type === 'service' ? 'text-[#1B7F46] font-semibold' : ''
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-0 top-full mt-3 w-[540px] bg-white border border-[#111A14]/12 rounded-xl shadow-xl p-4 grid grid-cols-2 gap-1.5 z-50"
                >
                  {SERVICES.map((srv) => {
                    const isActive = route.type === 'service' && route.slug === srv.slug;
                    return (
                      <button
                        key={srv.slug}
                        type="button"
                        onClick={() => handleLinkClick({ type: 'service', slug: srv.slug })}
                        className={`flex items-center justify-between text-left px-3 py-2.5 rounded-lg transition-colors ${
                          isActive
                            ? 'bg-[#1B7F46]/10 text-[#1B7F46] font-semibold'
                            : 'text-[#111A14] hover:bg-[#F1F4EF]'
                        }`}
                      >
                        <div className="min-w-0 pr-2">
                          <span className="font-mono text-[11px] text-[#5C6B61] mr-2 tabular-nums">
                            {srv.number}
                          </span>
                          <span className="text-sm">{srv.name}</span>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#5C6B61] shrink-0" />
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick({ type: 'home' }, 'recent-works')}
            className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1B7F46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7F46] rounded"
          >
            Recent Works
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick({ type: 'contact' })}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1B7F46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7F46] rounded ${
              route.type === 'contact' ? 'text-[#1B7F46] font-semibold' : ''
            }`}
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick({ type: 'terms' })}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1B7F46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7F46] rounded ${
              route.type === 'terms' ? 'text-[#1B7F46] font-semibold' : ''
            }`}
          >
            Terms &amp; Condition
          </button>
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              if (route.type === 'contact') {
                const el = document.getElementById('quote-form');
                el?.scrollIntoView({ behavior: 'smooth' });
              } else {
                handleLinkClick(route, 'quote-form');
              }
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#1B7F46] hover:bg-[#156638] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7F46] focus-visible:ring-offset-2"
          >
            Request Quote
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#111A14]/15 bg-white text-[#111A14] hover:bg-[#F1F4EF] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-white border-b border-[#111A14]/12"
          >
            <div className="px-4 py-4 space-y-2 max-h-[80vh] overflow-y-auto">
              <button
                type="button"
                onClick={() => handleLinkClick({ type: 'home' })}
                className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-[#111A14] hover:bg-[#F1F4EF]"
              >
                Home
              </button>

              <div className="pt-1 pb-2">
                <div className="px-3 pb-1.5 text-xs font-semibold text-[#5C6B61]">
                  Gardening Services in Nottingham
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                  {SERVICES.map((srv) => (
                    <button
                      key={srv.slug}
                      type="button"
                      onClick={() => handleLinkClick({ type: 'service', slug: srv.slug })}
                      className={`text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        route.type === 'service' && route.slug === srv.slug
                          ? 'bg-[#1B7F46]/10 text-[#1B7F46] font-semibold'
                          : 'text-[#37463C] hover:bg-[#F1F4EF]'
                      }`}
                    >
                      {srv.number}. {srv.name}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleLinkClick({ type: 'contact' })}
                className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-[#111A14] hover:bg-[#F1F4EF]"
              >
                Contact
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick({ type: 'terms' })}
                className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-[#111A14] hover:bg-[#F1F4EF]"
              >
                Terms &amp; Condition
              </button>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => handleLinkClick(route, 'quote-form')}
                  className="w-full py-3 px-4 rounded-lg bg-[#1B7F46] text-white text-sm font-semibold hover:bg-[#156638] transition-colors"
                >
                  Request Free Quote
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
