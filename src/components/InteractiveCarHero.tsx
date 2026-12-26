import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import {
  Sparkles,
  Sun,
  Zap,
  ShieldCheck,
  ArrowDownLeft,
  MessageCircle,
  Power,
  Gauge,
  Share2,
  Check,
  MoveHorizontal,
} from 'lucide-react';
import { BUSINESS } from '../data/business';
import { KineticHeadline, MagneticButton } from './MotionPrimitives';
import { AmbientMotionCanvas } from './AmbientMotionCanvas';
import { triggerHaptic } from '../utils/haptics';

type TintLevel = 0 | 30 | 50 | 70;
type LedTheme = 'ice' | 'cobalt' | 'amber';
type SeatColor = 'maroon' | 'black' | 'grey';
type StudioView = 'side' | 'front' | 'cabin';

const TINT_OPTIONS: { value: TintLevel; label: string; heatReject: string; opacity: number }[] = [
  { value: 0, label: '٠٪ شفاف', heatReject: '١٢٪', opacity: 0.25 },
  { value: 30, label: '٣٠٪ خفيف', heatReject: '٥٨٪', opacity: 0.56 },
  { value: 50, label: '٥٠٪ متوسط', heatReject: '٧٩٪', opacity: 0.78 },
  { value: 70, label: '٧٠٪ ملكي', heatReject: '٩٤٪', opacity: 0.93 },
];

const LED_THEMES: Record<
  LedTheme,
  { label: string; primary: string; glow: string; swatch: string }
> = {
  ice: {
    label: 'أبيض ثلجي',
    primary: '#E0F2FE',
    glow: 'rgba(186, 230, 253, 0.55)',
    swatch: '#E0F2FE',
  },
  cobalt: {
    label: 'أزرق الورشة',
    primary: '#3B82F6',
    glow: 'rgba(59, 130, 246, 0.6)',
    swatch: '#2563EB',
  },
  amber: {
    label: 'عنبر ذهبي',
    primary: '#F5B700',
    glow: 'rgba(245, 183, 0, 0.6)',
    swatch: '#F5B700',
  },
};

const SEAT_COLORS: Record<SeatColor, { label: string; fill: string; stitch: string; swatch: string }> = {
  maroon: { label: 'عنابي', fill: '#7F1D1D', stitch: '#F59E0B', swatch: '#881337' },
  black: { label: 'أسود', fill: '#18181B', stitch: '#52525B', swatch: '#27272A' },
  grey: { label: 'رمادي', fill: '#52525B', stitch: '#CBD5E1', swatch: '#71717A' },
};

const STUDIO_VIEWS: { id: StudioView; label: string }[] = [
  { id: 'side', label: 'جانبي' },
  { id: 'front', label: 'أمامي LED' },
  { id: 'cabin', label: 'المقصورة' },
];

export function InteractiveCarHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [tint, setTint] = useState<TintLevel>(50);
  const [led, setLed] = useState<LedTheme>('amber');
  const [seat, setSeat] = useState<SeatColor>('maroon');
  const [view, setView] = useState<StudioView>('side');
  const [driveMode, setDriveMode] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [copiedShare, setCopiedShare] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const stageY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  const activeTint = TINT_OPTIONS.find((t) => t.value === tint) ?? TINT_OPTIONS[2];
  const activeLed = LED_THEMES[led];
  const activeSeat = SEAT_COLORS[seat];

  const stageDragStartX = useRef<number | null>(null);

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    stageDragStartX.current = e.clientX;
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (stageDragStartX.current === null) return;
    const dx = e.clientX - stageDragStartX.current;
    stageDragStartX.current = null;
    if (Math.abs(dx) > 42) {
      const order: StudioView[] = ['front', 'side', 'cabin'];
      const curIdx = order.indexOf(view);
      const nextIdx = dx > 0 ? (curIdx + 1) % order.length : (curIdx - 1 + order.length) % order.length;
      setView(order[nextIdx]);
      triggerHaptic(12);
    }
  };

  const handleStagePointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Math.max(-7, Math.min(7, -ny * 12)),
      ry: Math.max(-9, Math.min(9, nx * 16)),
    });
  };

  const resetStageTilt = () => setTilt({ rx: 0, ry: 0 });

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: BUSINESS.name,
      text: 'شاهد موقع زيزو لزينة السيارات في مكة المكرمة — استوديو تفاعلي وحجز موعد فوري:',
      url: shareUrl,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        setCopiedShare(true);
        window.setTimeout(() => setCopiedShare(false), 2400);
      }
    } catch {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        setCopiedShare(true);
        window.setTimeout(() => setCopiedShare(false), 2400);
      }
    }
  };

  const whatsappDirectUrl = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    `السلام عليكم، أرغب بالاستفسار وحجز موعد في ${BUSINESS.name} (تظليل ${tint}% / إضاءة ${activeLed.label}).`
  )}`;

  return (
    <section
      id="studio"
      ref={sectionRef}
      className="scroll-mt-24 relative pt-20 pb-10 sm:pt-28 sm:pb-20 overflow-hidden studio-grid"
    >
      <AmbientMotionCanvas />
      {/* Dynamic Atmospheric Glows synced to chosen LED color */}
      <motion.div
        animate={{ backgroundColor: activeLed.glow }}
        transition={{ duration: 0.6 }}
        className="pointer-events-none absolute -top-20 start-1/2 -translate-x-1/2 w-[340px] sm:w-[580px] h-[240px] rounded-full opacity-25 blur-[110px]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Copy Column */}
          <div className="lg:col-span-6 text-center lg:text-start">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-3.5">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#F5B700]/30 bg-[#F5B700]/10 px-3.5 py-1.5 text-xs font-bold text-[#FFD54F]"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>مكة المكرمة · شارع معالي إبراهيم العنقري</span>
              </motion.div>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/10 px-3 py-1.5 text-xs font-bold text-slate-200 transition-colors min-h-[32px]"
              >
                {copiedShare ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">تم نسخ الرابط</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5 text-[#FFD54F]" />
                    <span>مشاركة العرض</span>
                  </>
                )}
              </button>
            </div>

            <h1 className="font-display text-[28px] sm:text-5xl font-black leading-[1.22] tracking-tight text-white">
              <KineticHeadline text="فخامة سيارتك تبدأ من" immediate />
              <span className="block mt-1">
                <KineticHeadline
                  text="تفاصيل زيزو الاحترافية"
                  wordClassName="amber-text-gradient"
                  delay={0.22}
                  immediate
                />
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35 }}
              className="mt-3.5 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              تظليل وعازل حراري يحمي من شمس مكة، تركيب داش كام بأسلاك مخفية، تلبيسات مراتب فاخرة،
              إضاءات LED، منتجات العناية الأصلية وتغيير الزيوت —{' '}
              <strong className="text-white">بموعد مسبق وبدون انتظار.</strong>
            </motion.p>

            {/* Primary Mobile-First CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.45 }}
              className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-2.5 sm:gap-3"
            >
              <MagneticButton
                href="#booking"
                className="w-full sm:w-auto whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-[#F5B700] to-[#FFD54F] text-[#07080B] font-display font-extrabold text-sm sm:text-base px-5 py-3.5 shadow-[0_12px_32px_-8px_rgba(245,183,0,0.65)] hover:brightness-105 transition-all min-h-[48px]"
              >
                <span>صمّم باقتك واحجز موعد</span>
                <ArrowDownLeft className="w-4 h-4 shrink-0" />
              </MagneticButton>

              <MagneticButton
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-2xl glass-panel text-white hover:border-[#F5B700]/45 font-bold text-sm sm:text-base px-5 py-3.5 transition-all min-h-[48px]"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>تواصل واتساب مباشر</span>
              </MagneticButton>
            </motion.div>

            {/* Quick Trust Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs text-slate-400"
            >
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/[0.04] border border-white/10 px-3 py-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#F5B700]" />
                <span>فحص وجودة قبل التسليم</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/[0.04] border border-white/10 px-3 py-1.5">
                <Zap className="w-3.5 h-3.5 text-[#60A5FA]" />
                <span>دفع مدى و Apple Pay</span>
              </span>
            </motion.div>
          </div>

          {/* Interactive Car Studio Column */}
          <motion.div
            style={{ y: stageY, scale: stageScale }}
            className="lg:col-span-6"
          >
            <div
              onPointerMove={handleStagePointer}
              onPointerLeave={resetStageTilt}
              onPointerDown={handleStagePointerDown}
              onPointerUp={handleStagePointerUp}
              className="relative rounded-3xl glass-panel luxury-beam-border p-3.5 sm:p-6 overflow-hidden border border-white/10"
            >
              {/* Speed Streaks when Night Drive Mode is active */}
              {driveMode && (
                <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
                  <div className="absolute top-16 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#F5B700]/60 to-transparent animate-speed-streak" />
                  <div
                    className="absolute top-28 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#60A5FA]/50 to-transparent animate-speed-streak"
                    style={{ animationDelay: '0.35s' }}
                  />
                  <div
                    className="absolute top-40 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/35 to-transparent animate-speed-streak"
                    style={{ animationDelay: '0.7s' }}
                  />
                </div>
              )}

              {/* Animated Scan Beam */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#F5B700]/10 to-transparent animate-scan-beam" />

              {/* Top Studio Telemetry Header (Strictly 2 balanced pills — never wraps!) */}
              <div className="flex items-center justify-between gap-2 text-xs mb-3 relative z-10">
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic(18);
                    setDriveMode((prev) => !prev);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-bold border transition-all min-h-[44px] whitespace-nowrap ${
                    driveMode
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                      : 'bg-white/5 border-white/15 text-slate-200 hover:border-[#F5B700]/45'
                  }`}
                >
                  <Power className="w-3.5 h-3.5 shrink-0" />
                  <span>{driveMode ? 'إيقاف التشغيل' : 'تشغيل المحرك'}</span>
                </button>

                <div className="flex items-center gap-1.5 rounded-full bg-[#07080B]/75 border border-white/10 px-3.5 py-2 min-h-[44px] whitespace-nowrap">
                  <Sun className="w-3.5 h-3.5 text-[#F5B700] shrink-0" />
                  <span className="text-slate-400">العزل:</span>
                  <motion.span
                    key={activeTint.heatReject}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="font-display font-bold text-[#FFD54F]"
                  >
                    {activeTint.heatReject}
                  </motion.span>
                </div>
              </div>

              {/* 3-Angle View Switcher Pills + Swipe Hint */}
              <div className="relative z-10 flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-1.5 w-full sm:w-auto justify-center">
                  {STUDIO_VIEWS.map((v) => {
                    const active = view === v.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => {
                          triggerHaptic(8);
                          setView(v.id);
                        }}
                        className="relative flex-1 sm:flex-none rounded-full px-3.5 py-2 text-xs font-bold transition-colors min-h-[44px]"
                      >
                        {active && (
                          <motion.span
                            layoutId="studioAnglePill"
                            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                            className="absolute inset-0 rounded-full bg-white/15 border border-[#F5B700]/50"
                          />
                        )}
                        <span className={`relative z-10 ${active ? 'text-[#FFD54F]' : 'text-slate-400'}`}>
                          {v.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-slate-400 whitespace-nowrap">
                  <MoveHorizontal className="w-3.5 h-3.5 text-[#F5B700]" />
                  <span>اسحب للتدوير</span>
                </span>
              </div>

              {/* 3D Tiltable Multi-Angle SVG Car Stage */}
              <motion.div
                animate={{
                  rotateX: tilt.rx,
                  rotateY: tilt.ry,
                  y: driveMode ? [0, -1.5, 0] : 0,
                }}
                transition={
                  driveMode
                    ? { y: { duration: 0.25, repeat: Infinity } }
                    : { type: 'spring', stiffness: 180, damping: 20 }
                }
                style={{ transformPerspective: 900 }}
                className="relative py-3 sm:py-5 select-none"
              >
                {/* Floating Speed & RPM HUD inside Car Stage */}
                {driveMode && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-1 left-1 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#07080B]/90 border border-emerald-500/45 px-2.5 py-1 text-[11px] font-bold text-emerald-300 shadow-lg"
                  >
                    <Gauge className="w-3.5 h-3.5 animate-pulse" />
                    <span>١٢٠ كم/س · ٤٢٠٠ RPM</span>
                  </motion.div>
                )}
                <motion.div
                  animate={{
                    background: `radial-gradient(ellipse at center, ${activeLed.glow} 0%, rgba(7,8,11,0) 70%)`,
                  }}
                  transition={{ duration: 0.45 }}
                  className="mx-auto w-[86%] h-9 -mb-5 rounded-full blur-md opacity-80"
                />

                <AnimatePresence mode="wait">
                  {view === 'side' && (
                    <motion.svg
                      key="view-side"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.28 }}
                      viewBox="0 0 800 300"
                      className="w-full h-auto drop-shadow-[0_24px_34px_rgba(0,0,0,0.85)]"
                      role="img"
                      aria-label="منظر جانبي للسيارة"
                    >
                      <defs>
                        <linearGradient id="carBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#2A3142" />
                          <stop offset="45%" stopColor="#171C28" />
                          <stop offset="100%" stopColor="#0C0F16" />
                        </linearGradient>
                        <linearGradient id="chromeTrim" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#64748B" />
                          <stop offset="50%" stopColor="#F8FAFC" />
                          <stop offset="100%" stopColor="#475569" />
                        </linearGradient>
                        <linearGradient id="headBeam" x1="0%" y1="50%" x2="100%" y2="50%">
                          <stop offset="0%" stopColor={activeLed.primary} stopOpacity={driveMode ? '0.85' : '0.55'} />
                          <stop offset="100%" stopColor={activeLed.primary} stopOpacity="0" />
                        </linearGradient>
                      </defs>

                      <line x1="40" y1="258" x2="760" y2="258" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />

                      <motion.polygon
                        points="115,172 10,140 10,220"
                        fill="url(#headBeam)"
                        animate={{ opacity: driveMode ? [0.85, 1, 0.85] : [0.55, 0.85, 0.55] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                      />

                      <path
                        d="M 105 212 L 95 178 Q 98 152 135 144 L 245 122 Q 315 74 430 70 Q 535 68 622 118 L 692 131 Q 716 140 714 172 L 705 212 Q 695 224 672 224 L 642 224 A 54 54 0 0 0 534 224 L 284 224 A 54 54 0 0 0 176 224 L 124 224 Q 108 224 105 212 Z"
                        fill="url(#carBodyGrad)"
                        stroke="rgba(255,255,255,0.16)"
                        strokeWidth="2"
                      />

                      <g opacity="0.9">
                        <path d="M 358 130 L 382 92 Q 392 88 400 96 L 392 130 Z" fill={activeSeat.fill} />
                        <path d="M 480 130 L 502 94 Q 512 90 520 98 L 512 130 Z" fill={activeSeat.fill} />
                      </g>

                      <motion.path
                        d="M 264 124 Q 324 81 426 79 L 434 130 L 254 130 Z"
                        fill="#04060A"
                        stroke="url(#chromeTrim)"
                        strokeWidth="1.5"
                        animate={{ fillOpacity: activeTint.opacity }}
                        transition={{ duration: 0.35 }}
                      />
                      <motion.path
                        d="M 448 79 Q 528 80 600 118 L 594 130 L 448 130 Z"
                        fill="#04060A"
                        stroke="url(#chromeTrim)"
                        strokeWidth="1.5"
                        animate={{ fillOpacity: activeTint.opacity }}
                        transition={{ duration: 0.35 }}
                      />

                      <path d="M 285 120 L 340 84 L 366 84 L 315 120 Z" fill="rgba(255,255,255,0.12)" />

                      <motion.line
                        x1="270"
                        y1="138"
                        x2="585"
                        y2="138"
                        stroke={activeLed.primary}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        animate={{ opacity: [0.55, 1, 0.55] }}
                        transition={{ duration: 2.2, repeat: Infinity }}
                      />

                      <path d="M 162 168 Q 390 154 672 158" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
                      <rect x="405" y="148" width="24" height="5" rx="2.5" fill="url(#chromeTrim)" />
                      <rect x="528" y="148" width="24" height="5" rx="2.5" fill="url(#chromeTrim)" />

                      <motion.path
                        d="M 102 161 L 154 152 L 146 170 L 99 174 Z"
                        fill={activeLed.primary}
                        style={{ filter: `drop-shadow(0 0 10px ${activeLed.primary})` }}
                      />

                      <path
                        d="M 684 140 L 712 148 L 708 164 L 678 158 Z"
                        fill="#EF4444"
                        style={{ filter: 'drop-shadow(0 0 8px rgba(239,68,68,0.8))' }}
                      />

                      {/* Wheels */}
                      {[230, 588].map((cx) => (
                        <g key={cx} transform={`translate(${cx}, 220)`}>
                          <circle r="44" fill="#090B10" stroke="#1E293B" strokeWidth="4" />
                          <circle r="30" fill="#111827" stroke="url(#chromeTrim)" strokeWidth="2.5" />
                          <motion.g
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: driveMode ? 1.4 : 14,
                              repeat: Infinity,
                              ease: 'linear',
                            }}
                          >
                            {[0, 60, 120, 180, 240, 300].map((deg) => (
                              <line
                                key={deg}
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="-27"
                                stroke="#CBD5E1"
                                strokeWidth="3"
                                strokeLinecap="round"
                                transform={`rotate(${deg})`}
                              />
                            ))}
                          </motion.g>
                          <circle r="9" fill={activeLed.primary} />
                        </g>
                      ))}

                      <circle cx="310" cy="92" r="3.5" fill="#38BDF8" />
                    </motion.svg>
                  )}

                  {view === 'front' && (
                    <motion.svg
                      key="view-front"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.28 }}
                      viewBox="0 0 800 300"
                      className="w-full h-auto drop-shadow-[0_24px_34px_rgba(0,0,0,0.85)]"
                      role="img"
                      aria-label="واجهة السيارة الأمامية وإضاءة LED"
                    >
                      <defs>
                        <linearGradient id="frontBody" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#2A3142" />
                          <stop offset="100%" stopColor="#0C0F16" />
                        </linearGradient>
                        <radialGradient id="ledFlare" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor={activeLed.primary} stopOpacity="0.85" />
                          <stop offset="100%" stopColor={activeLed.primary} stopOpacity="0" />
                        </radialGradient>
                      </defs>

                      {/* Side Mirrors */}
                      <rect x="130" y="106" width="46" height="22" rx="8" fill="#171C28" stroke="rgba(255,255,255,0.18)" />
                      <rect x="624" y="106" width="46" height="22" rx="8" fill="#171C28" stroke="rgba(255,255,255,0.18)" />

                      {/* Roof & Windshield */}
                      <path
                        d="M 190 128 L 245 48 Q 400 36 555 48 L 610 128 Z"
                        fill="#0A0F1A"
                        stroke="rgba(255,255,255,0.18)"
                        strokeWidth="2"
                      />
                      {/* Tinted Front Windshield */}
                      <motion.path
                        d="M 205 124 L 254 56 Q 400 46 546 56 L 595 124 Z"
                        fill="#04060A"
                        animate={{ fillOpacity: activeTint.opacity }}
                        transition={{ duration: 0.35 }}
                      />
                      {/* Dashcam on Windshield */}
                      <rect x="384" y="64" width="32" height="16" rx="4" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
                      <circle cx="400" cy="72" r="3.5" fill="#38BDF8" />

                      {/* Hood & Front Bumper */}
                      <path
                        d="M 155 142 Q 168 122 200 122 L 600 122 Q 632 122 645 142 L 662 218 Q 660 245 615 248 L 185 248 Q 140 245 138 218 Z"
                        fill="url(#frontBody)"
                        stroke="rgba(255,255,255,0.18)"
                        strokeWidth="2"
                      />

                      {/* Sport Grille */}
                      <path
                        d="M 280 164 L 520 164 L 502 222 L 298 222 Z"
                        fill="#07090E"
                        stroke="rgba(255,255,255,0.15)"
                        strokeWidth="2"
                      />
                      {/* Zizo Emblem in Center */}
                      <circle cx="400" cy="186" r="14" fill="#111827" stroke="#F5B700" strokeWidth="2" />
                      <text x="400" y="191" textAnchor="middle" fill="#FFD54F" fontSize="11" fontWeight="bold">
                        زيزو
                      </text>

                      {/* Dual LED Projector Headlights */}
                      <circle cx="212" cy="176" r="56" fill="url(#ledFlare)" opacity={driveMode ? 0.95 : 0.65} />
                      <circle cx="588" cy="176" r="56" fill="url(#ledFlare)" opacity={driveMode ? 0.95 : 0.65} />
                      <path d="M 164 162 L 254 174 L 246 192 L 160 184 Z" fill={activeLed.primary} />
                      <path d="M 636 162 L 546 174 L 554 192 L 640 184 Z" fill={activeLed.primary} />

                      {/* Tires Base */}
                      <rect x="150" y="242" width="66" height="26" rx="8" fill="#050608" />
                      <rect x="584" y="242" width="66" height="26" rx="8" fill="#050608" />
                    </motion.svg>
                  )}

                  {view === 'cabin' && (
                    <motion.svg
                      key="view-cabin"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.28 }}
                      viewBox="0 0 800 300"
                      className="w-full h-auto drop-shadow-[0_24px_34px_rgba(0,0,0,0.85)]"
                      role="img"
                      aria-label="منظر داخلي لمقصورة السيارة"
                    >
                      {/* Cabin Frame & Windshield */}
                      <rect x="70" y="24" width="660" height="252" rx="26" fill="#0A0D14" stroke="rgba(255,255,255,0.14)" strokeWidth="2" />
                      <motion.path
                        d="M 110 42 L 690 42 L 650 132 L 150 132 Z"
                        fill="#04070E"
                        animate={{ fillOpacity: activeTint.opacity }}
                        transition={{ duration: 0.35 }}
                      />

                      {/* Rearview Mirror + Dashcam */}
                      <rect x="360" y="48" width="80" height="18" rx="6" fill="#1E293B" stroke="rgba(255,255,255,0.2)" />
                      <rect x="386" y="68" width="28" height="15" rx="4" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
                      <circle cx="400" cy="75" r="3" fill="#38BDF8" />

                      {/* Dashboard & Ambient LED Strip */}
                      <path d="M 115 162 Q 400 130 685 162 L 685 215 L 115 215 Z" fill="#141925" />
                      <motion.path
                        d="M 122 164 Q 400 134 678 164"
                        fill="none"
                        stroke={activeLed.primary}
                        strokeWidth="4"
                        strokeLinecap="round"
                        style={{ filter: `drop-shadow(0 0 8px ${activeLed.primary})` }}
                      />

                      {/* Center Infotainment Screen */}
                      <rect x="348" y="136" width="104" height="58" rx="10" fill="#070A12" stroke="#F5B700" strokeWidth="1.5" />
                      <text x="400" y="170" textAnchor="middle" fill="#FFD54F" fontSize="14" fontWeight="bold">
                        زيزو ستوديو
                      </text>

                      {/* Quilted Left & Right Seat Covers */}
                      <g>
                        <rect x="148" y="182" width="150" height="90" rx="18" fill={activeSeat.fill} stroke={activeSeat.stitch} strokeWidth="2" />
                        <line x1="175" y1="196" x2="270" y2="196" stroke={activeSeat.stitch} strokeOpacity="0.45" strokeWidth="2" />
                        <line x1="175" y1="220" x2="270" y2="220" stroke={activeSeat.stitch} strokeOpacity="0.45" strokeWidth="2" />
                        <rect x="502" y="182" width="150" height="90" rx="18" fill={activeSeat.fill} stroke={activeSeat.stitch} strokeWidth="2" />
                        <line x1="530" y1="196" x2="625" y2="196" stroke={activeSeat.stitch} strokeOpacity="0.45" strokeWidth="2" />
                        <line x1="530" y1="220" x2="625" y2="220" stroke={activeSeat.stitch} strokeOpacity="0.45" strokeWidth="2" />
                      </g>

                      {/* Steering Wheel (Left Driver Side in KSA!) */}
                      <circle cx="240" cy="208" r="44" fill="none" stroke="#CBD5E1" strokeWidth="9" />
                      <circle cx="240" cy="208" r="14" fill="#1E293B" stroke="#F5B700" strokeWidth="2" />
                      <line x1="198" y1="208" x2="226" y2="208" stroke="#94A3B8" strokeWidth="6" />
                      <line x1="254" y1="208" x2="282" y2="208" stroke="#94A3B8" strokeWidth="6" />
                      <line x1="240" y1="222" x2="240" y2="250" stroke="#94A3B8" strokeWidth="6" />
                    </motion.svg>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Interactive Mobile-Friendly Control Deck */}
              <div className="space-y-3 pt-2 border-t border-white/10 relative z-10">
                {/* Control 1: Window Tint */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-slate-300 font-semibold">١. جرّب درجة التظليل الحراري</span>
                    <span className="text-[#FFD54F] font-bold">{activeTint.label}</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {TINT_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          triggerHaptic(8);
                          setTint(opt.value);
                        }}
                        className={`relative rounded-xl py-2.5 px-1 text-[11px] sm:text-xs font-bold transition-all min-h-[44px] ${
                          tint === opt.value
                            ? 'bg-[#F5B700] text-[#07080B] shadow-[0_0_16px_rgba(245,183,0,0.45)]'
                            : 'bg-white/[0.04] text-slate-300 hover:bg-white/10 border border-white/5'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Control 2 & 3: LED Glow + Seat Covers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <div className="text-xs text-slate-300 font-semibold mb-1.5">
                      ٢. إضاءة LED والأمبيانت
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(Object.keys(LED_THEMES) as LedTheme[]).map((key) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => {
                            triggerHaptic(8);
                            setLed(key);
                          }}
                          className={`flex items-center justify-center gap-1 rounded-xl py-2.5 px-1.5 text-[10.5px] sm:text-[11px] whitespace-nowrap font-bold border transition-all min-h-[44px] ${
                            led === key
                              ? 'border-[#F5B700] bg-white/10 text-white'
                              : 'border-white/5 bg-white/[0.03] text-slate-400 hover:text-white'
                          }`}
                        >
                          <span
                            className="h-2 w-2 rounded-full shrink-0"
                            style={{ backgroundColor: LED_THEMES[key].swatch }}
                          />
                          <span>{LED_THEMES[key].label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-slate-300 font-semibold mb-1.5">
                      ٣. لون تلبيسة المراتب
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(Object.keys(SEAT_COLORS) as SeatColor[]).map((key) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => {
                            triggerHaptic(8);
                            setSeat(key);
                          }}
                          className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-2 text-[11px] font-bold border transition-all min-h-[44px] ${
                            seat === key
                              ? 'border-[#F5B700] bg-white/10 text-white'
                              : 'border-white/5 bg-white/[0.03] text-slate-400 hover:text-white'
                          }`}
                        >
                          <span
                            className="h-2.5 w-2.5 rounded-full border border-white/25 shrink-0"
                            style={{ backgroundColor: SEAT_COLORS[key].swatch }}
                          />
                          <span>{SEAT_COLORS[key].label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
