import { useEffect, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface NavbarProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Smile Quiz', href: '#smile-quiz' },
  { label: 'Clinicians', href: '#team' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Locations', href: '#locations' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-[#e4d5dd] transition-[background-color,box-shadow] duration-200 ease-out ${
        scrolled
          ? 'bg-gradient-to-r from-[#fffdfc]/92 via-[#f4e9ee]/92 to-[#ebdde4]/92 backdrop-blur-md shadow-sm'
          : 'bg-gradient-to-r from-[#fffdfc]/95 via-[#f7eef2]/95 to-[#efe2e9]/95 backdrop-blur-xs shadow-none'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-8">
        <a
          href="#top"
          className="text-[15px] sm:text-lg font-bold tracking-tight text-[#1f0f18] whitespace-nowrap shrink-0"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Orchid Dental Care
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5c4c54]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#1f0f18] transition-colors duration-150 border-b border-transparent hover:border-[#7a1c4b]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <m.button
            type="button"
            onClick={onOpenBooking}
            whileHover={prefersReduced ? undefined : { scale: 1.02 }}
            whileTap={prefersReduced ? undefined : { scale: 0.97 }}
            transition={{ duration: 0.15, ease: EASE_OUT_EXPO }}
            className="px-2.5 sm:px-4 min-h-[40px] py-2 text-[11px] sm:text-sm font-medium text-white bg-[#7a1c4b] hover:bg-[#5e1439] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book an Appointment
          </m.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-[#d9c7d0] bg-white/85 text-[#2a1721] hover:bg-white transition-colors cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <m.nav
            aria-label="Mobile navigation"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            className="md:hidden absolute inset-x-0 top-full bg-[#faf5f7] border-b border-[#e4d5dd] px-4 sm:px-6 py-3 flex flex-col shadow-md"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] flex items-center text-base font-medium text-[#2a1721] hover:text-[#7a1c4b] border-b border-[#ebdde4] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
