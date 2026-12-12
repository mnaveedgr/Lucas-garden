import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar, ActiveRoute } from './components/Navbar';
import { HeroUltraSlider } from './components/HeroUltraSlider';
import { ServicesBentoSection } from './components/ServicesBentoSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { UltraWorksSlider } from './components/UltraWorksSlider';
import { ReviewsCarousel } from './components/ReviewsCarousel';
import { ServiceAreasSection } from './components/ServiceAreasSection';
import { QuoteSection } from './components/QuoteSection';
import { ServicePageView } from './components/ServicePageView';
import { ContactPageView, TermsPageView } from './components/ContactAndTermsViews';
import { Footer } from './components/Footer';
import { SERVICES } from './data/servicesData';

function parseHashToRoute(): ActiveRoute {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash || hash === 'home') return { type: 'home' };
  if (hash === 'contact') return { type: 'contact' };
  if (hash === 'terms') return { type: 'terms' };
  if (hash.startsWith('service/')) {
    const slug = hash.slice('service/'.length);
    if (SERVICES.some((s) => s.slug === slug)) {
      return { type: 'service', slug };
    }
  }
  return { type: 'home' };
}

function routeToHash(route: ActiveRoute): string {
  if (route.type === 'home') return '#home';
  if (route.type === 'contact') return '#contact';
  if (route.type === 'terms') return '#terms';
  return `#service/${route.slug}`;
}

export default function App() {
  const [route, setRoute] = useState<ActiveRoute>(() => parseHashToRoute());
  const [quoteSubject, setQuoteSubject] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((nextRoute: ActiveRoute, scrollToId?: string) => {
    const targetHash = routeToHash(nextRoute);
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    setRoute(nextRoute);

    if (scrollToId) {
      window.setTimeout(() => {
        const el = document.getElementById(scrollToId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const scrollToQuote = useCallback((subject?: string) => {
    if (subject) setQuoteSubject(subject);
    window.setTimeout(() => {
      const el = document.getElementById('quote-form');
      el?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  }, []);

  const activeService =
    route.type === 'service'
      ? SERVICES.find((s) => s.slug === route.slug) ?? SERVICES[0]
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F4] text-[#111A14]">
      <Navbar route={route} onNavigate={navigate} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {route.type === 'home' && (
            <motion.div
              key="view-home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <HeroUltraSlider
                onSelectService={(slug) => navigate({ type: 'service', slug })}
                onScrollToQuote={() => scrollToQuote()}
              />

              {/* Welcome Intro Band */}
              <section className="py-12 lg:py-16 bg-white border-b border-[#111A14]/8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid lg:grid-cols-12 gap-6 items-center">
                    <div className="lg:col-span-5">
                      <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111A14]">
                        Lucas Gardening LTD – Expert Gardening Services in Nottingham
                      </h2>
                    </div>
                    <div className="lg:col-span-7">
                      <p className="text-base sm:text-lg text-[#37463C] leading-relaxed">
                        Welcome to Lucas Gardening LTD, your trusted partner for professional gardening Nottingham services. We provide comprehensive garden care tailored to Nottingham’s climate, soil, and local environment. From small garden maintenance to large landscaping projects, our team ensures your outdoor spaces look their best all year round.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <ServicesBentoSection
                onSelectService={(slug) => navigate({ type: 'service', slug })}
              />

              <WhyChooseSection onRequestQuote={() => scrollToQuote()} />

              <UltraWorksSlider
                onRequestSimilarQuote={(cat) => scrollToQuote(cat)}
              />

              <ReviewsCarousel />

              <ServiceAreasSection
                onSelectArea={(area) => scrollToQuote(`Garden service in ${area}`)}
              />

              <QuoteSection prefilledSubject={quoteSubject} />
            </motion.div>
          )}

          {route.type === 'service' && activeService && (
            <motion.div
              key={`view-service-${activeService.slug}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <ServicePageView
                service={activeService}
                onNavigateHome={() => navigate({ type: 'home' })}
                onSelectService={(slug) => navigate({ type: 'service', slug })}
              />
            </motion.div>
          )}

          {route.type === 'contact' && (
            <motion.div
              key="view-contact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <ContactPageView onNavigateHome={() => navigate({ type: 'home' })} />
            </motion.div>
          )}

          {route.type === 'terms' && (
            <motion.div
              key="view-terms"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <TermsPageView
                onNavigateHome={() => navigate({ type: 'home' })}
                onNavigateContact={() => navigate({ type: 'contact' })}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
