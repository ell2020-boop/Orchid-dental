import { useState } from 'react';
import {
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
  useReducedMotion,
} from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  CLINIC_IMAGES,
  TRUST_METRICS,
  type TreatmentCategory,
} from './data/clinicData';
import { Navbar } from './components/Navbar';
import { ResilientImage } from './components/ResilientImage';
import { ServicesSection } from './components/ServicesSection';
import { SmileQuiz } from './components/SmileQuiz';
import { TeamAndCareSection } from './components/TeamAndCareSection';
import { ProofAndFaqSection } from './components/ProofAndFaqSection';
import { Footer, LocationsSection } from './components/LocationsAndFooter';
import { BookingModal } from './components/BookingModal';
import { BuiltByBadge } from './components/BuiltByBadge';
import { CountUpValue, EASE_OUT_EXPO } from './components/MotionPrimitives';

function AppContent() {
  const [activeCategory, setActiveCategory] =
    useState<TreatmentCategory>('Cosmetic');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(
    undefined
  );
  const [preselectedBranch, setPreselectedBranch] = useState<string | undefined>(
    undefined
  );
  const prefersReduced = useReducedMotion();

  const openBookingWith = (service?: string, branch?: string) => {
    setPreselectedService(service);
    setPreselectedBranch(branch);
    setBookingOpen(true);
  };

  return (
    <div
      id="top"
      className="min-h-dvh bg-[linear-gradient(160deg,#fffdfc_0%,#f5ecf0_42%,#ecdfe6_76%,#f7f0f4_100%)] text-[#1f0f18] overflow-x-clip"
    >
      <Navbar onOpenBooking={() => openBookingWith()} />

      <main>
        {/* Hero Split */}
        <section className="relative overflow-hidden bg-[linear-gradient(135deg,#ffffff_0%,#f7eef2_52%,#eadbe3_100%)] border-b border-[#e4d5dd]">
          {/* Subtle CSS-only slow ambient shapes behind hero */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div className="hero-ambient-blob absolute -top-28 -left-24 w-96 h-96 rounded-full bg-[#e6bfd3]/40 blur-3xl" />
            <div className="hero-ambient-blob-alt absolute top-12 right-1/3 w-80 h-80 rounded-full bg-white/85 blur-3xl" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-20">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <m.p
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReduced ? 0.2 : 0.38,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="text-xs font-medium text-[#7a1c4b] mb-3 sm:mb-4"
                >
                  Lagos Dental Practice · Victoria Island &amp; Lekki Phase 1
                </m.p>

                {/* Keep Hero H1 at opacity: 1 immediately so LCP is never delayed */}
                <m.h1
                  initial={prefersReduced ? false : { y: 18 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                  className="font-semibold tracking-tight text-[#1f0f18] leading-[1.08]"
                  style={{ fontSize: 'clamp(2.125rem, 4vw, 3.75rem)' }}
                >
                  Excellence in every smile we care for.
                </m.h1>

                <m.p
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReduced ? 0.2 : 0.45,
                    delay: prefersReduced ? 0 : 0.08,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="mt-4 sm:mt-5 text-base sm:text-lg text-[#52434b] leading-relaxed max-w-xl"
                >
                  Unhurried preventive, cosmetic, orthodontic, and implant dentistry
                  built around plain-language conversations and written upfront pricing
                  before any procedure begins.
                </m.p>

                <m.div
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReduced ? 0.2 : 0.45,
                    delay: prefersReduced ? 0 : 0.16,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
                >
                  <m.button
                    type="button"
                    onClick={() => openBookingWith()}
                    whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                    transition={{ duration: 0.15, ease: EASE_OUT_EXPO }}
                    className="cta-pulse-ring w-full sm:w-auto min-h-[48px] sm:min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#7a1c4b] hover:bg-[#5e1439] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 shadow-xs hover:shadow-md"
                  >
                    Book an Appointment
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </m.button>

                  <m.a
                    href="#smile-quiz"
                    whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                    transition={{ duration: 0.15, ease: EASE_OUT_EXPO }}
                    className="w-full sm:w-auto min-h-[48px] sm:min-h-[44px] inline-flex items-center justify-center px-5 py-3.5 text-sm font-medium text-[#1f0f18] bg-white/90 hover:bg-white border border-[#d6c4cd] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    Take 1-Min Smile Quiz
                  </m.a>
                </m.div>

                <m.p
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReduced ? 0.2 : 0.45,
                    delay: prefersReduced ? 0 : 0.24,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="mt-5 sm:mt-6 text-xs text-[#6e5d66] leading-relaxed"
                >
                  Same-day emergency visits available · Leading Nigerian HMOs accepted ·
                  Flexible aligner &amp; implant installment plans
                </m.p>
              </div>

              {/* Keep Hero image at opacity: 1 immediately so LCP is never delayed */}
              <m.div
                initial={prefersReduced ? false : { y: 20, scale: 0.985 }}
                animate={{ y: 0, scale: 1 }}
                transition={{
                  duration: 0.55,
                  delay: prefersReduced ? 0 : 0.06,
                  ease: EASE_OUT_EXPO,
                }}
                className="lg:col-span-6"
              >
                <div className="h-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[380px] rounded-xl overflow-hidden border border-[#e3d4dc] bg-white shadow-xs">
                  <ResilientImage
                    priority
                    src={CLINIC_IMAGES.heroStudio}
                    alt="Sunlit travertine reception desk and calm patient lounge inside Orchid Dental Care"
                    className="w-full h-full object-cover"
                    fallbackTitle="Orchid Dental Care"
                    fallbackSubtitle="Victoria Island & Lekki Phase 1 Studios"
                  />
                </div>
              </m.div>
            </div>

            {/* Full-Width 4-Column Trust & Metrics Row Below Hero Split */}
            <div className="mt-10 sm:mt-12 pt-7 sm:pt-8 border-t border-[#dfc9d4] grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
              {TRUST_METRICS.map((metric, index) => (
                <m.div
                  key={metric.label}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: prefersReduced ? 0.2 : 0.45,
                    delay: prefersReduced ? 0 : 0.08 * index,
                    ease: EASE_OUT_EXPO,
                  }}
                >
                  <p className="text-xl sm:text-3xl font-semibold text-[#1f0f18] tracking-tight font-mono tabular-nums">
                    <CountUpValue value={metric.value} />
                  </p>
                  <p className="text-xs sm:text-sm text-[#5c4c54] mt-1">
                    {metric.label}
                  </p>
                </m.div>
              ))}
            </div>
          </div>
        </section>

        <ServicesSection
          activeCategory={activeCategory}
          onChangeCategory={setActiveCategory}
          onSelectTreatment={(title) => openBookingWith(title)}
        />

        <SmileQuiz
          onBookRecommendation={(treatmentTitle, branchName) =>
            openBookingWith(treatmentTitle, branchName)
          }
        />

        <TeamAndCareSection
          onBookWithDoctor={(branchName) => openBookingWith(undefined, branchName)}
        />

        <ProofAndFaqSection />

        <LocationsSection
          onBookBranch={(branchName) => openBookingWith(undefined, branchName)}
        />
      </main>

      <Footer onSelectCategoryLink={(category) => setActiveCategory(category)} />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        preselectedService={preselectedService}
        preselectedBranch={preselectedBranch}
      />

      <BuiltByBadge isModalOpen={bookingOpen} />
    </div>
  );
}

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <AppContent />
      </MotionConfig>
    </LazyMotion>
  );
}
