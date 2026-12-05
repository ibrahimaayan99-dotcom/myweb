import React, {useEffect, useRef, useState} from 'react';
import {motion, useInView, useScroll, useSpring} from 'motion/react';
import {ArrowUp, Building2} from 'lucide-react';
import type {PageId} from '../types/university';

export const EASE_CURVE = [0.16, 1, 0.3, 1] as const;

export function PageTransition({
  pageKey,
  children,
}: {
  pageKey: PageId;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      key={pageKey}
      initial={{opacity: 0, y: 12}}
      animate={{opacity: 1, y: 0}}
      exit={{opacity: 0, y: -8}}
      transition={{duration: 0.35, ease: EASE_CURVE}}
    >
      {children}
    </motion.div>
  );
}

export function RevealBlock({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{opacity: 0, y: 20}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.12}}
      transition={{duration: 0.55, delay, ease: EASE_CURVE}}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({
  value,
  suffix = '',
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, {once: true, amount: 0.5});
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let frameId = 0;
    const duration = 1100;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function ScrollProgressBar() {
  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{scaleX}}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] bg-[#C59B27] origin-left z-50 pointer-events-none"
    />
  );
}

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, {passive: true});
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <motion.button
      type="button"
      onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
      initial={{opacity: 0, scale: 0.9}}
      animate={{opacity: 1, scale: 1}}
      exit={{opacity: 0, scale: 0.9}}
      whileHover={{y: -2}}
      whileTap={{scale: 0.96}}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0B1F3A] text-white border border-[#C59B27]/50 shadow-lg hover:bg-[#132E53] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27] transition-colors cursor-pointer"
    >
      <ArrowUp className="h-5 w-5" />
    </motion.button>
  );
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1F3A] via-[#132E53] to-[#1D4170] text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="h-9 w-9 text-[#DFBA4C] mb-2 opacity-90" />
        <p className="text-sm font-medium text-white/90">
          {fallbackTitle || 'Isra University, Islamabad Campus'}
        </p>
        <p className="text-xs text-slate-300 mt-1">Visual Preview Unavailable</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
