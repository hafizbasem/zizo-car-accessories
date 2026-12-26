import React, { useRef, useState } from 'react';
import { motion, useInView, useScroll, useSpring } from 'motion/react';

/**
 * Word-level masked reveal for Arabic text.
 * Splits by spaces (never characters) so Arabic cursive ligatures remain intact.
 * Uses a single reliable container useInView trigger so words never get stuck invisible.
 */
export function KineticHeadline({
  text,
  className = '',
  wordClassName = '',
  delay = 0,
  immediate = false,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(containerRef, {
    once: true,
    amount: 'some',
    margin: '120px 0px 120px 0px',
  });
  const words = text.trim().split(/\s+/);
  const shouldReveal = immediate || inView;

  return (
    <span ref={containerRef} className={`inline-flex flex-wrap gap-x-2.5 gap-y-1 ${className}`}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden py-0.5">
          <motion.span
            className={`inline-block ${wordClassName}`}
            initial={{ y: 28, opacity: 0 }}
            animate={shouldReveal ? { y: 0, opacity: 1 } : { y: 28, opacity: 0 }}
            transition={{
              duration: 0.55,
              delay: delay + index * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/**
 * Tactile spring button with magnetic hover pull and crisp mobile tap bounce.
 */
export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  target,
  rel,
  ariaLabel,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    setOffset({ x, y });
  };

  const resetOffset = () => setOffset({ x: 0, y: 0 });

  const content = (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetOffset}
      animate={{ x: offset.x, y: offset.y }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
      className="inline-block w-full sm:w-auto"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          onClick={onClick}
          className={className}
        >
          {children}
        </a>
      ) : (
        <button type="button" aria-label={ariaLabel} onClick={onClick} className={className}>
          {children}
        </button>
      )}
    </motion.div>
  );

  return content;
}

/**
 * Top GPU-accelerated scroll telemetry bar.
 */
export function ScrollProgressGauge() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div className="fixed top-0 inset-x-0 z-50 h-[3px] bg-white/5 pointer-events-none">
      <motion.div
        style={{ scaleX, transformOrigin: 'right' }}
        className="h-full bg-gradient-to-l from-[#F5B700] via-[#FFD54F] to-[#2563EB] shadow-[0_0_12px_rgba(245,183,0,0.85)]"
      />
    </div>
  );
}
