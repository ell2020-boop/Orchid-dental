import { useRef } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CLINICIANS, CLINIC_IMAGES } from '../data/clinicData';
import { ResilientImage } from './ResilientImage';
import {
  AnimatedAccentLine,
  EASE_OUT_EXPO,
  REVEAL_VIEWPORT,
  Reveal,
  createRevealItemVariants,
  staggerContainerVariants,
} from './MotionPrimitives';

interface TeamAndCareSectionProps {
  onBookWithDoctor: (branchName: string) => void;
}

const CARE_PILLARS = [
  {
    index: '01',
    title: 'People, Not Just Teeth',
    body: 'Every new patient begins with a 60-minute unhurried consultation in a sunlit room—giving you time to ask questions before touching a single instrument.',
  },
  {
    index: '02',
    title: 'Written Fees Before Treatment',
    body: 'We print clear, itemized treatment plans with insurance breakdowns and payment options upfront, so financial surprises never happen at checkout.',
  },
  {
    index: '03',
    title: '3D Digital Precision',
    body: 'Low-radiation CBCT imaging and optical intraoral scanners replace messy putty molds and let you preview aligner or crown outcomes on screen.',
  },
];

export function TeamAndCareSection({ onBookWithDoctor }: TeamAndCareSectionProps) {
  const suiteRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const cardVariants = createRevealItemVariants(prefersReduced);

  const { scrollYProgress } = useScroll({
    target: suiteRef,
    offset: ['start end', 'end start'],
  });
  const suiteParallaxY = useTransform(scrollYProgress, [0, 1], [-16, 16]);

  return (
    <section
      className="py-14 sm:py-20 bg-[linear-gradient(145deg,#efe4ea_0%,#fbf7f9_50%,#e8d8e1_100%)] border-b border-[#e4d5dd]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* About / Philosophy Split */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch pb-12 sm:pb-16 border-b border-[#dfc9d4]">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <Reveal>
              <p className="text-xs font-medium text-[#7a1c4b] mb-2">
                Our Clinical Philosophy
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#1f0f18]">
                Modern dentistry built on calm rooms and plain language
              </h2>
              <AnimatedAccentLine />
              <p className="mt-4 text-[#52434b] leading-relaxed">
                Founded in 2012, Orchid Dental Care brings restorative, orthodontic,
                and cosmetic specialists together under two quiet Lagos roofs—eliminating
                offsite referrals and rushed 15-minute slots.
              </p>
            </Reveal>

            <m.div
              initial="hidden"
              whileInView="visible"
              viewport={REVEAL_VIEWPORT}
              variants={staggerContainerVariants}
              className="mt-7 sm:mt-8 space-y-5 sm:space-y-6"
            >
              {CARE_PILLARS.map((pillar) => (
                <m.div
                  key={pillar.index}
                  variants={cardVariants}
                  className="pt-4 sm:pt-5 border-t border-[#dfc9d4] grid sm:grid-cols-12 gap-1.5 sm:gap-4"
                >
                  <span className="sm:col-span-2 text-xs font-mono font-medium text-[#7a1c4b] tabular-nums">
                    {pillar.index}.
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="text-base font-semibold text-[#1f0f18]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#52434b] mt-1 leading-relaxed">
                      {pillar.body}
                    </p>
                  </div>
                </m.div>
              ))}
            </m.div>
          </div>

          <Reveal delay={0.1} className="lg:col-span-6">
            {/* Single subtle scroll parallax on one large below-the-fold architectural image */}
            <div
              ref={suiteRef}
              className="h-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[340px] rounded-xl overflow-hidden border border-[#e3d4dc] bg-white shadow-xs"
            >
              <m.div
                style={prefersReduced ? undefined : { y: suiteParallaxY, scale: 1.07 }}
                className="w-full h-full"
              >
                <ResilientImage
                  src={CLINIC_IMAGES.treatmentSuite}
                  alt="Sunlit dental treatment suite with ergonomic chair and frosted architectural glass at Orchid Dental Care"
                  className="w-full h-full object-cover"
                  fallbackTitle="Treatment Suite Architecture"
                  fallbackSubtitle="Warm-Water Piezo Hygiene & 3D CBCT Imaging"
                />
              </m.div>
            </div>
          </Reveal>
        </div>

        {/* Meet the Clinical Team */}
        <div id="team" className="scroll-mt-16 pt-12 sm:pt-16">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#7a1c4b] mb-2">
                Meet the Clinicians
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1f0f18]">
                Dedicated specialists leading every visit
              </h2>
              <AnimatedAccentLine />
            </div>
            <p className="text-sm text-[#52434b] max-w-sm">
              Supported by six registered dental hygienists and patient coordinators
              across both Lagos locations.
            </p>
          </Reveal>

          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={REVEAL_VIEWPORT}
            variants={staggerContainerVariants}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            {CLINICIANS.map((doctor) => (
              <m.article
                key={doctor.id}
                variants={cardVariants}
                whileHover={prefersReduced ? undefined : { y: -5 }}
                whileTap={prefersReduced ? undefined : { y: -2, scale: 0.995 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className="group flex flex-col justify-between bg-white rounded-xl border border-[#e3d4dc] overflow-hidden transition-shadow duration-200 hover:shadow-md hover:border-[#cbb5c0]"
              >
                <div>
                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#f4eaef] border-b border-[#e3d4dc]">
                    <ResilientImage
                      src={doctor.image}
                      alt={`${doctor.name}, ${doctor.role} at Orchid Dental Care`}
                      className="w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                      fallbackTitle={doctor.name}
                      fallbackSubtitle={doctor.role}
                    />
                  </div>

                  <div className="p-5 sm:p-6">
                    <p className="text-xs text-[#6e5d66]">
                      {doctor.branch} <span aria-hidden="true">·</span> {doctor.experience}
                    </p>
                    <h3 className="text-xl font-semibold text-[#1f0f18] mt-1.5">
                      {doctor.name}
                    </h3>
                    <p className="text-sm font-medium text-[#7a1c4b] mt-0.5">
                      {doctor.role}
                    </p>
                    <p className="text-xs text-[#6e5d66] mt-1">{doctor.credentials}</p>

                    <p className="text-sm text-[#52434b] leading-relaxed mt-4">
                      {doctor.bio}
                    </p>

                    <p className="mt-4 pt-4 border-t border-[#f0e5eb] text-xs text-[#52434b]">
                      <span className="font-medium text-[#1f0f18]">Focus: </span>
                      {doctor.focusAreas.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                  <m.button
                    type="button"
                    onClick={() =>
                      onBookWithDoctor(
                        doctor.branch.includes('Lekki') &&
                          !doctor.branch.includes('Victoria')
                          ? 'Lekki Phase 1 Studio'
                          : 'Victoria Island Studio'
                      )
                    }
                    whileHover={prefersReduced ? undefined : { scale: 1.01 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                    transition={{ duration: 0.15, ease: EASE_OUT_EXPO }}
                    className="w-full min-h-[44px] py-2.5 px-4 text-sm font-medium text-[#1f0f18] bg-[#f4eaef] hover:bg-[#e8d7e0] rounded-lg transition-colors duration-150 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    Book with {doctor.name.split(',')[0]}
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </m.button>
                </div>
              </m.article>
            ))}
          </m.div>
        </div>
      </div>
    </section>
  );
}
