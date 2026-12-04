import { useEffect } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';
import { BookingForm } from './BookingForm';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
  preselectedBranch?: string;
}

export function BookingModal({
  isOpen,
  onClose,
  preselectedService,
  preselectedBranch,
}: BookingModalProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#160a11]/65 backdrop-blur-xs"
          onClick={onClose}
        >
          <m.div
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.98, y: 24 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.98, y: 20 }
            }
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="w-full max-w-2xl max-h-[92dvh] overflow-y-auto overscroll-contain bg-white rounded-t-2xl sm:rounded-xl border border-[#e3d4dc] shadow-xl p-5 sm:p-8 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 sm:pb-5 border-b border-[#e8dce2] mb-5 sm:mb-6">
              <div>
                <p className="text-xs font-medium text-[#7a1c4b]">
                  Online Scheduling · Victoria Island &amp; Lekki Phase 1
                </p>
                <h2
                  id="booking-modal-title"
                  className="text-xl sm:text-2xl font-semibold text-[#1f0f18] tracking-tight mt-1"
                >
                  Book your visit at Orchid Dental Care
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking dialog"
                className="w-11 h-11 flex items-center justify-center rounded-lg border border-[#e3d4dc] text-[#5c4c54] hover:bg-[#faf5f7] hover:text-[#1f0f18] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <BookingForm
              compact
              preselectedService={preselectedService}
              preselectedBranch={preselectedBranch}
              onSuccessDone={onClose}
            />
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
