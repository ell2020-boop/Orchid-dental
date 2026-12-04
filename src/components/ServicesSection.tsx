import { useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  CLINIC_IMAGES,
  SMILE_CASES,
  TREATMENTS,
  TREATMENT_CATEGORIES,
  type TreatmentCategory,
} from '../data/clinicData';
import { ResilientImage } from './ResilientImage';
import {
  AnimatedAccentLine,
  EASE_OUT_EXPO,
  REVEAL_VIEWPORT,
  Reveal,
  createRevealItemVariants,
  staggerContainerVariants,
} from './MotionPrimitives';

interface ServicesSectionProps {
  activeCategory: TreatmentCategory;
  onChangeCategory: (category: TreatmentCategory) => void;
  onSelectTreatment: (treatmentTitle: string) => void;
}

export function ServicesSection({
  activeCategory,
  onChangeCategory,
  onSelectTreatment,
}: ServicesSectionProps) {
  const [selectedCaseId, setSelectedCaseId] = useState(SMILE_CASES[0].id);
  const prefersReduced = useReducedMotion();
  const cardVariants = createRevealItemVariants(prefersReduced);

  const visibleTreatments = TREATMENTS.filter(
    (item) => item.category === activeCategory
  );
  const activeCase =
    SMILE_CASES.find((c) => c.id === selectedCaseId) ?? SMILE_CASES[0];

  return (
    <section
      id="services"
      className="scroll-mt-16 py-14 sm:py-20 bg-[linear-gradient(165deg,#faf4f7_0%,#efe3e9_52%,#f6eef2_100%)] border-b border-[#e4d5dd]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 sm:pb-8 border-b border-[#dfc9d4]">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-medium text-[#7a1c4b] mb-2">
              Comprehensive Dental Services
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#1f0f18]">
              Transparent treatments planned around your comfort
            </h2>
            <AnimatedAccentLine />
          </Reveal>

          <div
            role="tablist"
            aria-label="Treatment categories"
            className="grid grid-cols-2 sm:inline-flex items-center gap-1 p-1 bg-[#eadce3] rounded-lg border border-[#d9c7d0] w-full sm:w-auto"
          >
            {TREATMENT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onChangeCategory(category)}
                  className={`min-h-[40px] px-3 sm:px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.98] ${
                    isActive
                      ? 'bg-white text-[#1f0f18] shadow-xs'
                      : 'text-[#5c4c54] hover:text-[#1f0f18]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Treatment Grid */}
        <m.div
          key={activeCategory}
          initial="hidden"
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          variants={staggerContainerVariants}
          className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {visibleTreatments.map((treatment) => {
            const isMarquee = Boolean(treatment.featured);
            return (
              <m.article
                key={treatment.id}
                variants={cardVariants}
                whileHover={prefersReduced ? undefined : { y: -5 }}
                whileTap={prefersReduced ? undefined : { y: -2, scale: 0.995 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className={`flex flex-col justify-between p-5 sm:p-8 rounded-xl border border-[#e3d4dc] transition-shadow duration-200 hover:border-[#cbb5c0] hover:shadow-md ${
                  isMarquee ? 'lg:col-span-2 bg-white' : 'lg:col-span-1 bg-[#fcf8fa]'
                }`}
              >
                <div>
                  <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-baseline justify-between gap-2 sm:gap-4 pb-4 border-b border-[#ebdde4]">
                    <h3 className="text-lg sm:text-xl font-semibold text-[#1f0f18] tracking-tight">
                      {treatment.index}. {treatment.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-[#5c4c54] font-mono tabular-nums whitespace-nowrap shrink-0">
                      <span className="font-medium text-[#7a1c4b]">
                        From {treatment.startingPrice}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{treatment.duration}</span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm sm:text-base text-[#52434b] leading-relaxed">
                    {treatment.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {treatment.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[#3b2631]"
                      >
                        <Check
                          className="w-4 h-4 text-[#7a1c4b] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 sm:mt-8 pt-4 sm:pt-5 border-t border-[#ebdde4] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[#6e5d66]">
                    Written estimate provided prior to care
                  </span>
                  <m.button
                    type="button"
                    onClick={() => onSelectTreatment(treatment.title)}
                    whileHover={prefersReduced ? undefined : { x: 2 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                    className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-medium text-[#7a1c4b] hover:text-[#5e1439] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Schedule Visit
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </m.button>
                </div>
              </m.article>
            );
          })}
        </m.div>

        {/* Before & After Clinical Case Studies (Claim-to-Proof Adjacency) */}
        <div className="mt-12 sm:mt-16 pt-10 sm:pt-14 border-t border-[#dfc9d4] grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <Reveal className="lg:col-span-5">
            <div className="group h-full aspect-[4/3] lg:aspect-auto lg:min-h-[300px] rounded-xl overflow-hidden border border-[#e3d4dc] bg-white transition-shadow duration-200 hover:shadow-md">
              <ResilientImage
                src={CLINIC_IMAGES.cosmeticSmile}
                alt="Healthy natural smile restored through conservative cosmetic dental artistry at Orchid Dental Care"
                className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                fallbackTitle="Clinical Smile Case Gallery"
                fallbackSubtitle="Conservative Enamel Aesthetics"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#7a1c4b]">
                    Clinical Outcomes &amp; Case Notes
                  </p>
                  <h3 className="text-xl sm:text-2xl font-semibold text-[#1f0f18] tracking-tight mt-1">
                    Documented patient restorations
                  </h3>
                  <AnimatedAccentLine />
                </div>

                <div className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 bg-[#eadce3] rounded-lg border border-[#d9c7d0] self-start sm:self-auto w-full sm:w-auto">
                  {SMILE_CASES.map((smileCase) => {
                    const active = smileCase.id === activeCase.id;
                    return (
                      <button
                        key={smileCase.id}
                        type="button"
                        onClick={() => setSelectedCaseId(smileCase.id)}
                        className={`min-h-[40px] sm:min-h-0 px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.98] ${
                          active
                            ? 'bg-white text-[#1f0f18] shadow-xs'
                            : 'text-[#5c4c54] hover:text-[#1f0f18]'
                        }`}
                      >
                        {smileCase.index}
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <m.div
                  key={activeCase.id}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  className="mt-5 sm:mt-6 p-5 sm:p-6 rounded-xl border border-[#e3d4dc] bg-white"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6e5d66]">
                    <span className="font-medium text-[#1f0f18]">{activeCase.treatment}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{activeCase.duration}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeCase.clinician}</span>
                  </div>

                  <h4 className="text-lg font-semibold text-[#1f0f18] mt-3">
                    {activeCase.title}
                  </h4>

                  <div className="mt-5 grid sm:grid-cols-2 gap-5 sm:gap-6 pt-5 border-t border-[#ebdde4]">
                    <div>
                      <p className="text-xs font-medium text-[#6e5d66]">Initial Presentation</p>
                      <p className="text-sm text-[#3b2631] mt-1.5 leading-relaxed">
                        {activeCase.beforeNote}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#7a1c4b]">Clinical Outcome</p>
                      <p className="text-sm text-[#3b2631] mt-1.5 leading-relaxed">
                        {activeCase.outcomeNote}
                      </p>
                    </div>
                  </div>
                </m.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
              <p className="text-[#52434b]">
                Every cosmetic or implant consultation includes a digital 3D scan preview.
              </p>
              <m.button
                type="button"
                onClick={() => onSelectTreatment(activeCase.treatment)}
                whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                transition={{ duration: 0.15, ease: EASE_OUT_EXPO }}
                className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 text-sm font-medium text-white bg-[#24121c] hover:bg-[#381b2b] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Request Case Consult
              </m.button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
