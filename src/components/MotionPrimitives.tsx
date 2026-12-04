import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  m,
  useInView,
  useReducedMotion,
  type Variants,
} from 'motion/react';

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const REVEAL_VIEWPORT = {
  once: true,
  amount: 0.15,
} as const;

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export function createRevealItemVariants(reducedMotion: boolean | null): Variants {
  return {
    hidden: reducedMotion
      ? { opacity: 0 }
      : { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reducedMotion ? 0.25 : 0.5,
        ease: EASE_OUT_EXPO,
      },
    },
  };
}

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <m.div
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{
        duration: prefersReduced ? 0.25 : 0.5,
        delay: prefersReduced ? 0 : delay,
        ease: EASE_OUT_EXPO,
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

interface RevealGroupProps {
  children: ReactNode;
  className?: string;
}

export function RevealGroup({ children, className = '' }: RevealGroupProps) {
  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={REVEAL_VIEWPORT}
      variants={staggerContainerVariants}
      className={className}
    >
      {children}
    </m.div>
  );
}

interface AnimatedAccentLineProps {
  className?: string;
}

export function AnimatedAccentLine({ className = '' }: AnimatedAccentLineProps) {
  const prefersReduced = useReducedMotion();

  return (
    <m.span
      aria-hidden="true"
      initial={prefersReduced ? { opacity: 0 } : { scaleX: 0, opacity: 0.4 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={REVEAL_VIEWPORT}
      transition={{
        duration: prefersReduced ? 0.2 : 0.55,
        ease: EASE_OUT_EXPO,
      }}
      style={{ transformOrigin: 'left center' }}
      className={`block h-0.5 w-12 bg-[#7a1c4b] mt-3 ${className}`}
    />
  );
}

interface CountUpValueProps {
  value: string;
}

export function CountUpValue({ value }: CountUpValueProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();

  const match = value.match(/^([^0-9]*)([0-9][0-9,]*)(.*)$/);
  const prefix = match ? match[1] : '';
  const targetNumber = match ? parseInt(match[2].replace(/,/g, ''), 10) : 0;
  const suffix = match ? match[3] : value;
  const useCommas = match ? match[2].includes(',') : false;

  const [displayNumber, setDisplayNumber] = useState<number>(targetNumber);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!match || !isInView || prefersReduced || hasAnimatedRef.current) {
      return;
    }

    hasAnimatedRef.current = true;
    const durationMs = 1200;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayNumber(Math.round(targetNumber * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayNumber(targetNumber);
      }
    };

    setDisplayNumber(0);
    frameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameId);
  }, [isInView, match, prefersReduced, targetNumber]);

  if (!match) {
    return <span ref={ref}>{value}</span>;
  }

  const formatted = useCommas
    ? displayNumber.toLocaleString('en-US')
    : String(displayNumber);

  return (
    <span ref={ref} className="inline-block">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
