import { useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { ArrowRight, RotateCcw, Check } from 'lucide-react';
import {
  SMILE_QUIZ_QUESTIONS,
  computeQuizRecommendation,
} from '../data/clinicData';
import {
  AnimatedAccentLine,
  EASE_OUT_EXPO,
  Reveal,
} from './MotionPrimitives';

interface SmileQuizProps {
  onBookRecommendation: (treatmentTitle: string, branchName: string) => void;
}

export function SmileQuiz({ onBookRecommendation }: SmileQuizProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);
  const prefersReduced = useReducedMotion();

  const currentQuestion = SMILE_QUIZ_QUESTIONS[stepIndex];
  const totalSteps = SMILE_QUIZ_QUESTIONS.length;
  const recommendation = computeQuizRecommendation(answers);

  const handleSelectOption = (optionId: string) => {
    const updated = { ...answers, [currentQuestion.id]: optionId };
    setAnswers(updated);

    if (stepIndex < totalSteps - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setStepIndex(0);
    setShowResult(false);
  };

  return (
    <section
      id="smile-quiz"
      className="scroll-mt-16 py-14 sm:py-20 bg-[linear-gradient(135deg,#1f0f18_0%,#301525_55%,#4a1833_100%)] text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#f2b3cf] mb-3">
              1-Minute Smile Quiz
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white">
              Unsure which treatment fits your goals?
            </h2>
            <AnimatedAccentLine className="bg-[#e08ab2]" />
            <p className="mt-4 text-[#dfd0d7] leading-relaxed max-w-md">
              Answer four quick clinical questions to see your recommended care path,
              transparent starting fee, and estimated timeline—no email or sign-up required.
            </p>

            <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-[#4b293b] space-y-3 text-sm text-[#dfd0d7]">
              <div className="flex items-center gap-3">
                <Check className="w-4 h-4 text-[#e08ab2] shrink-0" aria-hidden="true" />
                <span>Instant starting fee range before you book</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-4 h-4 text-[#e08ab2] shrink-0" aria-hidden="true" />
                <span>Matched directly to the right specialist</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-4 h-4 text-[#e08ab2] shrink-0" aria-hidden="true" />
                <span>Sensitivity and comfort preferences saved to your visit</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="bg-[#2b1522]/85 border border-[#593447] rounded-xl p-5 sm:p-8">
              <AnimatePresence mode="wait">
                {!showResult ? (
                  <m.div
                    key={currentQuestion.id}
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  >
                    <div className="flex items-center justify-between gap-4 pb-4 sm:pb-5 border-b border-[#593447]">
                      <span className="text-xs font-mono text-[#f2b3cf] tabular-nums">
                        {currentQuestion.stepLabel}
                      </span>
                      <div className="flex items-center gap-1.5" aria-label="Quiz progress">
                        {SMILE_QUIZ_QUESTIONS.map((q, idx) => (
                          <button
                            key={q.id}
                            type="button"
                            onClick={() => idx <= Object.keys(answers).length && setStepIndex(idx)}
                            disabled={idx > Object.keys(answers).length}
                            aria-label={`Go to question ${idx + 1}`}
                            className={`h-2 sm:h-1.5 rounded-sm transition-all duration-150 ${
                              idx === stepIndex
                                ? 'w-8 bg-[#e08ab2]'
                                : idx < stepIndex || answers[q.id]
                                ? 'w-5 sm:w-4 bg-[#9c3667] cursor-pointer'
                                : 'w-4 bg-[#5c394b] cursor-not-allowed'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <h3 className="text-lg sm:text-2xl font-semibold text-white mt-5 sm:mt-6">
                      {currentQuestion.prompt}
                    </h3>

                    <div className="mt-5 sm:mt-6 grid sm:grid-cols-2 gap-3">
                      {currentQuestion.options.map((option) => {
                        const isSelected = answers[currentQuestion.id] === option.id;
                        return (
                          <m.button
                            key={option.id}
                            type="button"
                            onClick={() => handleSelectOption(option.id)}
                            whileHover={prefersReduced ? undefined : { y: -2 }}
                            whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                            transition={{ duration: 0.15, ease: EASE_OUT_EXPO }}
                            className={`min-h-[60px] text-left p-4 rounded-lg border transition-colors duration-150 cursor-pointer ${
                              isSelected
                                ? 'bg-[#5c193a]/70 border-[#e08ab2] text-white'
                                : 'bg-[#1a0c14]/70 border-[#4e2d3e] text-[#f6edf1] hover:border-[#8f5b75] hover:bg-[#210f19]'
                            }`}
                          >
                            <p className="font-medium text-sm text-white">{option.label}</p>
                            <p className="text-xs text-[#d6c2cc] mt-1">{option.detail}</p>
                          </m.button>
                        );
                      })}
                    </div>

                    {stepIndex > 0 && (
                      <div className="mt-6 pt-4 border-t border-[#593447]/80 flex justify-between items-center">
                        <button
                          type="button"
                          onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                          className="min-h-[40px] py-2 text-xs font-medium text-[#dfd0d7] hover:text-white transition-colors cursor-pointer"
                        >
                          Back to previous question
                        </button>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="min-h-[40px] py-2 text-xs font-medium text-[#b59aa8] hover:text-white transition-colors cursor-pointer"
                        >
                          Start over
                        </button>
                      </div>
                    )}
                  </m.div>
                ) : (
                  <m.div
                    key="quiz-result"
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#593447]">
                      <span className="text-xs font-medium text-[#f2b3cf]">
                        Recommended Treatment Match
                      </span>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="min-h-[40px] inline-flex items-center gap-1.5 text-xs font-medium text-[#dfd0d7] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        Retake Quiz
                      </button>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-semibold text-white mt-5">
                      {recommendation.treatmentTitle}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#dfd0d7] leading-relaxed">
                      {recommendation.rationale}
                    </p>

                    <div className="mt-6 grid sm:grid-cols-3 gap-4 py-4 border-y border-[#593447]">
                      <div>
                        <p className="text-xs text-[#b59aa8]">Starting Estimate</p>
                        <p className="text-sm font-mono font-medium text-white mt-1 tabular-nums">
                          {recommendation.startingPrice}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#b59aa8]">Expected Timeline</p>
                        <p className="text-sm font-medium text-white mt-1">
                          {recommendation.timeline}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#b59aa8]">Matched Clinician</p>
                        <p className="text-sm font-medium text-white mt-1">
                          {recommendation.clinicianName}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-xs text-[#dfd0d7] bg-[#1a0c14]/70 border border-[#593447] rounded-lg p-3.5">
                      {recommendation.comfortNote}
                    </p>

                    <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4">
                      <m.button
                        type="button"
                        onClick={() =>
                          onBookRecommendation(
                            recommendation.treatmentTitle,
                            recommendation.branchName
                          )
                        }
                        whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                        whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                        transition={{ duration: 0.15, ease: EASE_OUT_EXPO }}
                        className="w-full sm:w-auto min-h-[48px] sm:min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-[#9d2c62] hover:bg-[#b53773] text-white rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Book at {recommendation.branchName}
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </m.button>
                      <a
                        href="#services"
                        className="text-center sm:text-left py-2 text-sm font-medium text-[#dfd0d7] hover:text-white transition-colors"
                      >
                        Browse all treatments
                      </a>
                    </div>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
