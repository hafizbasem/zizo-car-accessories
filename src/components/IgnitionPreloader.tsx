import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export function IgnitionPreloader({ onComplete }: { onComplete: () => void }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const duration = prefersReduced ? 250 : 1250;
    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, duration);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  const skip = () => {
    setVisible(false);
    onComplete();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#07080B] px-6 overflow-hidden"
        >
          {/* Ambient radial glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1.1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="absolute w-72 h-72 rounded-full bg-[#F5B700]/15 blur-[90px]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 0.7, scale: 1.2 }}
            transition={{ duration: 1.1, delay: 0.15 }}
            className="absolute w-64 h-64 rounded-full bg-[#2563EB]/15 blur-[90px] translate-y-12"
          />

          {/* Tachometer / Headlight arc SVG */}
          <div className="relative flex flex-col items-center">
            <svg viewBox="0 0 220 120" className="w-56 h-32 overflow-visible">
              <defs>
                <linearGradient id="rpmGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#2563EB" />
                  <stop offset="50%" stopColor="#F5B700" />
                  <stop offset="100%" stopColor="#FFF3C4" />
                </linearGradient>
              </defs>
              {/* Background gauge track */}
              <path
                d="M 22 100 A 88 88 0 0 1 198 100"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="6"
                strokeLinecap="round"
              />
              {/* Animated ignition sweep */}
              <motion.path
                d="M 22 100 A 88 88 0 0 1 198 100"
                fill="none"
                stroke="url(#rpmGrad)"
                strokeWidth="6"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Center LED headlight beam */}
              <motion.ellipse
                cx="110"
                cy="98"
                rx="48"
                ry="8"
                fill="rgba(245, 183, 0, 0.25)"
                initial={{ opacity: 0, scaleX: 0.2 }}
                animate={{ opacity: [0, 1, 0.7], scaleX: [0.2, 1.1, 1] }}
                transition={{ duration: 0.9 }}
              />
            </svg>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="text-center -mt-3"
            >
              <div className="font-display text-3xl sm:text-4xl font-black tracking-tight amber-text-gradient drop-shadow-[0_0_24px_rgba(245,183,0,0.4)]">
                زيزو لزينة السيارات
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
                className="mt-2 text-xs sm:text-sm text-slate-400 tracking-wide"
              >
                مكة المكرمة · تجهيز وحماية وتقنية السيارات
              </motion.p>
            </motion.div>
          </div>

          <button
            type="button"
            onClick={skip}
            className="mt-10 text-xs text-slate-500 hover:text-[#F5B700] transition-colors px-4 py-1.5 rounded-full border border-white/10"
          >
            تخطي الدخول
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
