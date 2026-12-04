import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { Code2, X } from 'lucide-react';
import { EASE_OUT_EXPO } from './MotionPrimitives';

// 1. Creator details (name, email, and portfolio link)
const CREATOR_INFO = {
  name: 'Fortune Allwell',
  email: 'fortuneallwell2020@gmail.com',
  portfolioUrl: 'https://Flameweave.vercel.app',
} as const;

// 2. Badge colors derived from the site's existing palette (footer/ink #1f0f18, light cream #fffdfc, primary CTA #7a1c4b)
const BADGE_COLORS = {
  BADGE_DARK: '#1f0f18',
  BADGE_LIGHT: '#fffdfc',
  BADGE_ACCENT: '#7a1c4b',
  BADGE_ON_ACCENT: '#fffdfc',
} as const;

function withAlpha(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

interface BuiltByBadgeProps {
  isModalOpen?: boolean;
  contactFormElementId?: string;
}

export function BuiltByBadge({
  isModalOpen = false,
  contactFormElementId = 'contact-booking-form',
}: BuiltByBadgeProps) {
  const [hasLoadedDelay, setHasLoadedDelay] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isFormInView, setIsFormInView] = useState(false);
  const [businessName, setBusinessName] = useState('Orchid Dental Care');

  const containerRef = useRef<HTMLDivElement | null>(null);
  const pillButtonRef = useRef<HTMLButtonElement | null>(null);
  const prefersReduced = useReducedMotion();

  // Read business name directly from the site header / title after mount
  useEffect(() => {
    const headerBrand = document.querySelector('header a')?.textContent?.trim();
    if (headerBrand) {
      setBusinessName(headerBrand);
    }
  }, []);

  // Fade in 3 seconds after the page loads
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setHasLoadedDelay(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, []);

  // Hide badge while the inline booking/contact form is visible on screen
  useEffect(() => {
    const target = document.getElementById(contactFormElementId);
    if (!target || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsFormInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.05 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [contactFormElementId]);

  const shouldShowBadge = hasLoadedDelay && !isFormInView && !isModalOpen;

  // Collapse if the contact form or booking modal hides the badge
  useEffect(() => {
    if (!shouldShowBadge && isExpanded) {
      setIsExpanded(false);
    }
  }, [shouldShowBadge, isExpanded]);

  // Close expanded card on outside tap/click or Escape key
  useEffect(() => {
    if (!isExpanded) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsExpanded(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsExpanded(false);
        window.requestAnimationFrame(() => {
          pillButtonRef.current?.focus();
        });
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isExpanded]);

  const mailtoSubject = `Website inquiry (from ${businessName})`;
  const mailtoBody = `Hi ${CREATOR_INFO.name.split(' ')[0]},\n\nI saw the ${businessName} website and would like to discuss a website for my business.`;
  const mailtoHref = `mailto:${CREATOR_INFO.email}?subject=${encodeURIComponent(
    mailtoSubject
  )}&body=${encodeURIComponent(mailtoBody)}`;

  return (
    <AnimatePresence>
      {shouldShowBadge && (
        <m.div
          ref={containerRef}
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: prefersReduced ? 0.2 : 0.35, ease: EASE_OUT_EXPO }}
          style={{
            left: '12px',
            bottom: 'max(12px, env(safe-area-inset-bottom))',
          }}
          className="fixed z-30"
        >
          <AnimatePresence mode="wait" initial={false}>
            {!isExpanded ? (
              <m.button
                key="badge-pill"
                ref={pillButtonRef}
                type="button"
                onClick={() => setIsExpanded(true)}
                aria-label={`Built by ${CREATOR_INFO.name}. Open website inquiry options`}
                aria-expanded={false}
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.94, y: 4 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.94, y: 4 }
                }
                transition={{
                  duration: prefersReduced ? 0.15 : 0.2,
                  ease: EASE_OUT_EXPO,
                }}
                whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                style={{
                  backgroundColor: withAlpha(BADGE_COLORS.BADGE_DARK, 0.85),
                  color: BADGE_COLORS.BADGE_LIGHT,
                  border: `1px solid ${withAlpha(BADGE_COLORS.BADGE_LIGHT, 0.2)}`,
                  borderRadius: '9999px',
                  padding: '7px 12px',
                  fontSize: '12px',
                  lineHeight: 1.2,
                }}
                className="inline-flex items-center min-[340px]:gap-1.5 backdrop-blur-xs shadow-md cursor-pointer select-none"
              >
                <Code2
                  style={{ width: '14px', height: '14px' }}
                  className="shrink-0"
                  aria-hidden="true"
                />
                <span className="hidden min-[340px]:inline whitespace-nowrap font-medium">
                  Built by {CREATOR_INFO.name}
                </span>
              </m.button>
            ) : (
              <m.div
                key="badge-card"
                role="region"
                aria-label="Website builder inquiry card"
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.92, y: 8 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.92, y: 8 }
                }
                transition={{
                  duration: prefersReduced ? 0.15 : 0.22,
                  ease: EASE_OUT_EXPO,
                }}
                style={{
                  width: '215px',
                  backgroundColor: BADGE_COLORS.BADGE_DARK,
                  color: BADGE_COLORS.BADGE_LIGHT,
                  border: `1px solid ${withAlpha(BADGE_COLORS.BADGE_LIGHT, 0.2)}`,
                  borderRadius: '12px',
                  padding: '12px',
                  transformOrigin: 'bottom left',
                }}
                className="shadow-xl"
              >
                <div className="flex items-start justify-between gap-2">
                  <p
                    style={{
                      fontSize: '13px',
                      lineHeight: 1.35,
                      color: BADGE_COLORS.BADGE_LIGHT,
                    }}
                    className="font-medium"
                  >
                    Want a website like this for your business?
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsExpanded(false);
                      window.requestAnimationFrame(() => {
                        pillButtonRef.current?.focus();
                      });
                    }}
                    aria-label="Close website inquiry card"
                    style={{
                      color: withAlpha(BADGE_COLORS.BADGE_LIGHT, 0.7),
                    }}
                    className="-m-1 p-1 rounded-md shrink-0 cursor-pointer transition-opacity hover:opacity-100"
                  >
                    <X
                      style={{ width: '14px', height: '14px' }}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <div
                  style={{ gap: '6px' }}
                  className="mt-3 flex flex-col w-full"
                >
                  <a
                    href={mailtoHref}
                    style={{
                      backgroundColor: BADGE_COLORS.BADGE_ACCENT,
                      color: BADGE_COLORS.BADGE_ON_ACCENT,
                      fontSize: '12px',
                      padding: '8px',
                      borderRadius: '8px',
                    }}
                    className="w-full text-center font-medium transition-opacity hover:opacity-90"
                  >
                    Email me
                  </a>
                  <a
                    href={CREATOR_INFO.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: 'transparent',
                      color: BADGE_COLORS.BADGE_LIGHT,
                      border: `1px solid ${withAlpha(BADGE_COLORS.BADGE_LIGHT, 0.4)}`,
                      fontSize: '12px',
                      padding: '8px',
                      borderRadius: '8px',
                    }}
                    className="w-full text-center font-medium transition-opacity hover:opacity-90"
                  >
                    View my work
                  </a>
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </m.div>
      )}
    </AnimatePresence>
  );
}
