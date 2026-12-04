import { useState } from 'react';
import { m, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { FAQS, TESTIMONIALS } from '../data/clinicData';
import {
  AnimatedAccentLine,
  EASE_OUT_EXPO,
  REVEAL_VIEWPORT,
  Reveal,
  createRevealItemVariants,
  staggerContainerVariants,
} from './MotionPrimitives';

export function ProofAndFaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);
  const prefersReduced = useReducedMotion();
  const cardVariants = createRevealItemVariants(prefersReduced);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      className="py-14 sm:py-20 bg-[linear-gradient(160deg,#fffdfc_0%,#f3e9ee_55%,#eadbe3_100%)] border-b border-[#e4d5dd]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Patient Reviews */}
        <div className="pb-12 sm:pb-16 border-b border-[#dfc9d4]">
          <Reveal className="max-w-2xl mb-8 sm:mb-10">
            <p className="text-xs font-medium text-[#7a1c4b] mb-2">
              Patient Stories
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1f0f18]">
              Experiences shared by Lagos patients
            </h2>
            <AnimatedAccentLine />
          </Reveal>

          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={REVEAL_VIEWPORT}
            variants={staggerContainerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6"
          >
            {TESTIMONIALS.map((item) => (
              <m.figure
                key={item.id}
                variants={cardVariants}
                whileHover={prefersReduced ? undefined : { y: -4 }}
                whileTap={prefersReduced ? undefined : { y: -2, scale: 0.995 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className="flex flex-col justify-between p-5 sm:p-6 rounded-xl border border-[#e3d4dc] bg-white transition-shadow duration-200 hover:shadow-md hover:border-[#cbb5c0]"
              >
                <div>
                  <p className="text-xs text-[#6e5d66]">
                    {item.treatment} <span aria-hidden="true">·</span> {item.branch}
                  </p>
                  <blockquote className="mt-4 text-sm sm:text-base text-[#2a1721] leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-6 pt-4 border-t border-[#ebdde4]">
                  <p className="text-sm font-semibold text-[#1f0f18]">
                    {item.patientName}
                  </p>
                  <p className="text-xs text-[#6e5d66] mt-0.5">
                    {item.beforeChange}
                  </p>
                </figcaption>
              </m.figure>
            ))}
          </m.div>
        </div>

        {/* Frequently Asked Questions */}
        <div id="faq" className="scroll-mt-16 pt-12 sm:pt-16 grid lg:grid-cols-12 gap-8 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <p className="text-xs font-medium text-[#7a1c4b] mb-2">
              Frequently Asked Questions
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1f0f18]">
              Clear answers before your visit
            </h2>
            <AnimatedAccentLine />
            <p className="mt-4 text-sm text-[#52434b] leading-relaxed">
              Still wondering about HMO coverage, emergency availability, or sensitivity
              care? Call either studio directly and speak with a clinical coordinator—never
              an automated phone tree.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8 divide-y divide-[#dfc9d4] border-y border-[#dfc9d4]">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-4 sm:py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full min-h-[48px] flex items-start justify-between gap-4 sm:gap-6 text-left cursor-pointer group"
                  >
                    <div>
                      <span className="block text-xs text-[#6e5d66] mb-1">
                        {faq.category}
                      </span>
                      <span className="text-base sm:text-lg font-semibold text-[#1f0f18] group-hover:text-[#7a1c4b] transition-colors">
                        {faq.question}
                      </span>
                    </div>
                    <m.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                      className="shrink-0 mt-1 inline-flex"
                    >
                      <ChevronDown
                        className={`w-5 h-5 transition-colors duration-150 ${
                          isOpen ? 'text-[#7a1c4b]' : 'text-[#6e5d66]'
                        }`}
                        aria-hidden="true"
                      />
                    </m.span>
                  </button>

                  {/* Smooth CSS grid-row accordion expansion without animating height property */}
                  <div
                    className={`grid transition-[grid-template-rows] duration-250 ease-out ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p
                        className={`pt-3 text-sm sm:text-base text-[#52434b] leading-relaxed pr-2 sm:pr-8 transition-[opacity,transform] duration-250 ease-out ${
                          isOpen
                            ? 'opacity-100 translate-y-0'
                            : 'opacity-0 -translate-y-1.5'
                        }`}
                      >
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
