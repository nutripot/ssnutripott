import React from 'react';
import { motion } from 'motion/react';

export type SpanAnimationVariant = 'up' | 'scale' | 'blur' | 'slide-x';

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealSpanProps {
  children: React.ReactNode;
  variant?: SpanAnimationVariant;
  delay?: number;
  duration?: number;
  className?: string;
}

/**
 * Reusable scroll-triggered animated span powered by Intersection Observer
 * (via Motion's whileInView with once: true so reveals never restart).
 */
export const RevealSpan: React.FC<RevealSpanProps> = ({
  children,
  variant = 'up',
  delay = 0,
  duration = 0.55,
  className = '',
}) => {
  const initial =
    variant === 'scale'
      ? { opacity: 0, scale: 0.92 }
      : variant === 'blur'
        ? { opacity: 0, y: 8, filter: 'blur(4px)' }
        : variant === 'slide-x'
          ? { opacity: 0, x: -8 }
          : { opacity: 0, y: 12 };

  const target =
    variant === 'scale'
      ? { opacity: 1, scale: 1 }
      : variant === 'blur'
        ? { opacity: 1, y: 0, filter: 'blur(0px)' }
        : variant === 'slide-x'
          ? { opacity: 1, x: 0 }
          : { opacity: 1, y: 0 };

  const displayClass = /\bblock\b/.test(className) ? '' : 'inline-block';

  return (
    <motion.span
      initial={initial}
      whileInView={target}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration, delay, ease: SMOOTH_EASE }}
      className={`${displayClass} ${className}`.trim()}
    >
      {children}
    </motion.span>
  );
};

interface WordRevealProps {
  text: string;
  className?: string;
  stagger?: number;
  duration?: number;
  delay?: number;
}

/**
 * Staggered word-by-word fade + slide-up reveal using inline-block spans
 * with preserved whitespace and zero layout shift.
 */
export const WordReveal: React.FC<WordRevealProps> = ({
  text,
  className = '',
  stagger = 0.045,
  duration = 0.5,
  delay = 0,
}) => {
  const words = text.split(' ');

  return (
    <span className={className}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{
            duration,
            delay: delay + index * stagger,
            ease: SMOOTH_EASE,
          }}
          className="inline-block"
        >
          {word}
          {index < words.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </span>
  );
};
