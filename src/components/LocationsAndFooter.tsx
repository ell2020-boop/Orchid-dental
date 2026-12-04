import { useState } from 'react';
import { m, useReducedMotion } from 'motion/react';
import { MapPin, Phone, Clock, Check } from 'lucide-react';
import {
  BRANCH_LOCATIONS,
  TREATMENT_CATEGORIES,
  type TreatmentCategory,
} from '../data/clinicData';
import { BookingForm } from './BookingForm';
import {
  AnimatedAccentLine,
  EASE_OUT_EXPO,
  REVEAL_VIEWPORT,
  Reveal,
  createRevealItemVariants,
  staggerContainerVariants,
} from './MotionPrimitives';

interface LocationsSectionProps {
  onBookBranch: (branchName: string) => void;
}

export function LocationsSection({ onBookBranch }: LocationsSectionProps) {
  const prefersReduced = useReducedMotion();
  const cardVariants = createRevealItemVariants(prefersReduced);

  return (
    <section
      id="locations"
      className="scroll-mt-16 py-14 sm:py-20 bg-[linear-gradient(150deg,#efe3e9_0%,#faf5f7_50%,#e8d9e1_100%)] border-b border-[#e4d5dd]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="max-w-2xl mb-8 sm:mb-10">
          <p className="text-xs font-medium text-[#7a1c4b] mb-2">
            Locations &amp; Online Scheduling
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#1f0f18]">
            Visit our Victoria Island or Lekki studio
          </h2>
          <AnimatedAccentLine />
          <p className="mt-3 text-[#52434b]">
            Both Lagos locations offer same-day emergency windows, Saturday morning
            hours, and dedicated compound parking.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={REVEAL_VIEWPORT}
            variants={staggerContainerVariants}
            className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-5 sm:gap-6"
          >
            {BRANCH_LOCATIONS.map((branch) => (
              <m.article
                key={branch.id}
                variants={cardVariants}
                whileHover={prefersReduced ? undefined : { y: -4 }}
                whileTap={prefersReduced ? undefined : { y: -2, scale: 0.995 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className="p-5 sm:p-6 rounded-xl border border-[#e3d4dc] bg-white transition-shadow duration-200 hover:shadow-md hover:border-[#cbb5c0]"
              >
                <p className="text-xs text-[#7a1c4b] font-medium">
                  {branch.neighborhood}
                </p>
                <h3 className="text-xl font-semibold text-[#1f0f18] mt-1">
                  {branch.name}
                </h3>

                <div className="mt-4 space-y-3 text-sm text-[#52434b]">
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      className="w-4 h-4 text-[#8c7a83] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[#1f0f18] font-medium">{branch.address}</p>
                      <p>{branch.cityStateZip}</p>
                      <p className="text-xs text-[#6e5d66] mt-1">{branch.parkingNote}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Clock
                      className="w-4 h-4 text-[#8c7a83] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="font-mono text-xs tabular-nums space-y-0.5">
                      <p className="text-[#2a1721]">{branch.weekdayHours}</p>
                      <p className="text-[#52434b]">{branch.saturdayHours}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Phone
                      className="w-4 h-4 text-[#8c7a83] shrink-0"
                      aria-hidden="true"
                    />
                    <a
                      href={`tel:${branch.phone.replace(/\D/g, '')}`}
                      className="font-mono text-sm font-medium text-[#7a1c4b] hover:underline tabular-nums py-1"
                    >
                      {branch.phone}
                    </a>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#f0e5eb]">
                  <button
                    type="button"
                    onClick={() => onBookBranch(branch.name)}
                    className="min-h-[40px] py-1.5 text-sm font-medium text-[#7a1c4b] hover:text-[#5e1439] transition-colors cursor-pointer"
                  >
                    Schedule at {branch.name} &rarr;
                  </button>
                </div>
              </m.article>
            ))}
          </m.div>

          <div id="contact-booking-form" className="lg:col-span-7">
            <Reveal delay={0.1} className="bg-white rounded-xl border border-[#e3d4dc] p-5 sm:p-8">
              <div className="pb-5 mb-6 border-b border-[#ebdde4]">
                <h3 className="text-xl font-semibold text-[#1f0f18]">
                  Request an Appointment Online
                </h3>
                <p className="text-sm text-[#52434b] mt-1">
                  Pick your preferred studio, service, date, and arrival window.
                </p>
              </div>
              <BookingForm />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

interface FooterProps {
  onSelectCategoryLink: (category: TreatmentCategory) => void;
}

export function Footer({ onSelectCategoryLink }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterError('Enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-[linear-gradient(180deg,#1f0f18_0%,#13080e_100%)] text-[#dfd0d7] py-14 sm:py-16 pb-[max(3.5rem,env(safe-area-inset-bottom))]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-[#3a202f]">
          <div className="sm:col-span-2 lg:col-span-4">
            <a
              href="#top"
              className="text-xl font-bold tracking-tight text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Orchid Dental Care
            </a>
            <p className="mt-3 text-sm text-[#bfa8b3] leading-relaxed max-w-sm">
              Calm, transparent preventive, cosmetic, orthodontic, and implant dentistry
              for Lagos individuals and families.
            </p>
            <p className="mt-4 text-xs text-[#bfa8b3]">
              MDCN &amp; HEFAMAA Accredited Dental Practice · Nigerian Dental Association Member
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-semibold text-white mb-3 sm:mb-4">Treatments</p>
            <ul className="space-y-2 text-sm">
              {TREATMENT_CATEGORIES.map((category) => (
                <li key={category}>
                  <a
                    href="#services"
                    onClick={() => onSelectCategoryLink(category)}
                    className="inline-block py-1 text-[#bfa8b3] hover:text-white transition-colors"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-semibold text-white mb-3 sm:mb-4">Explore</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#smile-quiz"
                  className="inline-block py-1 text-[#bfa8b3] hover:text-white transition-colors"
                >
                  1-Min Smile Quiz
                </a>
              </li>
              <li>
                <a
                  href="#team"
                  className="inline-block py-1 text-[#bfa8b3] hover:text-white transition-colors"
                >
                  Meet the Clinicians
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="inline-block py-1 text-[#bfa8b3] hover:text-white transition-colors"
                >
                  Patient FAQ
                </a>
              </li>
              <li>
                <a
                  href="#locations"
                  className="inline-block py-1 text-[#bfa8b3] hover:text-white transition-colors"
                >
                  Lagos Studios
                </a>
              </li>
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-4">
            <p className="text-xs font-semibold text-white mb-2">
              Dental Wellness Updates
            </p>
            <p className="text-xs text-[#bfa8b3] mb-4 leading-relaxed">
              Seasonal preventive reminders and open Saturday appointment alerts.
            </p>

            {newsletterSubscribed ? (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-[#2b1522] border border-[#593447] text-xs text-[#f2b3cf]">
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Subscribed. Thank you for joining Orchid Dental Care updates.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} noValidate className="flex flex-col sm:flex-row gap-2">
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 min-w-0 h-12 sm:h-10 px-3 text-base sm:text-sm bg-[#2b1522] border border-[#593447] text-white placeholder:text-[#9c828f] rounded-lg focus:border-[#e08ab2] focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[44px] sm:min-h-0 sm:h-10 px-4 text-sm sm:text-xs font-medium text-white bg-[#7a1c4b] hover:bg-[#93245b] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 active:scale-[0.98]"
                >
                  Subscribe
                </button>
              </form>
            )}
            {newsletterError && (
              <p className="text-xs text-rose-400 mt-1.5">{newsletterError}</p>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9c828f]">
          <p>&copy; 2026 Orchid Dental Care. All rights reserved.</p>
          <p className="font-mono tabular-nums">
            Victoria Island +234 809 555 0148 · Lekki Phase 1 +234 809 555 0192
          </p>
        </div>
      </div>
    </footer>
  );
}
