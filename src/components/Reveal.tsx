import { motion, useReducedMotion, type MotionStyle, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  style?: MotionStyle;
};

export function Reveal({ children, className, delay = 0, y = 28, once = true, style }: RevealProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      style={style}
      initial={reduce ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-8% 0px -8% 0px' }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

const lineVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055 } },
};

const wordVariants: Variants = {
  hidden: { y: '112%', rotate: 2.5, opacity: 0 },
  show: {
    y: '0%',
    rotate: 0,
    opacity: 1,
    transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1] },
  },
};

type AnimatedLinesProps = {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p';
};

/** Reveals editorial headlines line by line, then word by word, when they enter the viewport. */
export function AnimatedLines({
  lines,
  className = '',
  lineClassName = '',
  delay = 0,
  as: Tag = 'h2',
}: AnimatedLinesProps) {
  const reduce = useReducedMotion();
  if (reduce) {
    return (
      <Tag className={className}>
        {lines.map((line) => (
          <span key={line} className={`block ${lineClassName}`}>
            {line}
          </span>
        ))}
      </Tag>
    );
  }
  return (
    <Tag className={className} aria-label={lines.join(' ')}>
      <motion.span
        className="block"
        variants={lineVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-12% 0px' }}
        transition={{ delayChildren: delay }}
        aria-hidden="true"
      >
        {lines.map((line, lineIndex) => (
          <span key={line} className={`block overflow-hidden pb-[0.06em] ${lineClassName}`}>
            {line.split(' ').map((word, wordIndex) => (
              <span key={`${word}-${wordIndex}`} className="inline-block overflow-hidden align-bottom">
                <motion.span
                  className="inline-block will-change-transform"
                  variants={wordVariants}
                  transition={{ delay: delay + lineIndex * 0.05 }}
                >
                  {word}
                  {wordIndex < line.split(' ').length - 1 ? '\u00A0' : ''}
                </motion.span>
              </span>
            ))}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
