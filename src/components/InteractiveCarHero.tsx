import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Sparkles, Sun, Zap, ShieldCheck, ArrowDownLeft, MessageCircle } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { KineticHeadline, MagneticButton } from './MotionPrimitives';

type TintLevel = 0 | 30 | 50 | 70;
type LedTheme = 'ice' | 'cobalt' | 'amber';
type SeatColor = 'maroon' | 'black' | 'grey';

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
    label: 'أبيض LED',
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

const SEAT_COLORS: Record<SeatColor, { label: string; fill: string; swatch: string }> = {
  maroon: { label: 'عنابي', fill: '#7F1D1D', swatch: '#881337' },
  black: { label: 'أسود', fill: '#18181B', swatch: '#27272A' },
  grey: { label: 'رمادي', fill: '#52525B', swatch: '#71717A' },
};

export function InteractiveCarHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [tint, setTint] = useState<TintLevel>(50);
  const [led, setLed] = useState<LedTheme>('amber');
  const [seat, setSeat] = useState<SeatColor>('maroon');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const stageY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  const activeTint = TINT_OPTIONS.find((t) => t.value === tint) ?? TINT_OPTIONS[2];
  const activeLed = LED_THEMES[led];
  const activeSeat = SEAT_COLORS[seat];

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

  const whatsappDirectUrl = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    `السلام عليكم، أرغب بالاستفسار وحجز موعد في ${BUSINESS.name} (تظليل ${tint}% / تجهيز السيارة).`
  )}`;

  return (
    <section
      id="studio"
      ref={sectionRef}
      className="relative pt-24 pb-12 sm:pt-28 sm:pb-20 overflow-hidden studio-grid"
    >
      {/* Dynamic Atmospheric Glows synced to chosen LED color */}
      <motion.div
        animate={{ backgroundColor: activeLed.glow }}
        transition={{ duration: 0.6 }}
        className="pointer-events-none absolute -top-20 start-1/2 -translate-x-1/2 w-[340px] sm:w-[580px] h-[240px] rounded-full opacity-25 blur-[110px]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Copy Column */}
          <div className="lg:col-span-6 text-center lg:text-start">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#F5B700]/30 bg-[#F5B700]/10 px-3.5 py-1.5 text-xs font-bold text-[#FFD54F] mb-4"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>مكة المكرمة · شارع معالي إبراهيم العنقري</span>
            </motion.div>

            <h1 className="font-display text-3xl sm:text-5xl font-black leading-[1.2] tracking-tight text-white">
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
              className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0"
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
              className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3"
            >
              <MagneticButton
                href="#booking"
                className="w-full sm:w-auto whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-[#F5B700] to-[#FFD54F] text-[#07080B] font-display font-extrabold text-sm sm:text-base px-5 py-3.5 shadow-[0_12px_32px_-8px_rgba(245,183,0,0.65)] hover:brightness-105 transition-all"
              >
                <span>صمّم باقتك واحجز موعد</span>
                <ArrowDownLeft className="w-4 h-4 shrink-0" />
              </MagneticButton>

              <MagneticButton
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-2xl glass-panel text-white hover:border-[#F5B700]/45 font-bold text-sm sm:text-base px-5 py-3.5 transition-all"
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
              className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs text-slate-400"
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
              className="relative rounded-3xl glass-panel p-4 sm:p-6 overflow-hidden border border-white/10"
            >
              {/* Animated Scan Beam */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#F5B700]/10 to-transparent animate-scan-beam" />

              {/* Top Studio Telemetry Header */}
              <div className="flex items-center justify-between gap-2 text-xs mb-3 relative z-10">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1">
                  <span className="h-2 w-2 rounded-full bg-[#F5B700] animate-pulse" />
                  <span className="text-slate-200 font-semibold">استوديو المعاينة المباشرة</span>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-[#07080B]/70 border border-white/10 px-3 py-1">
                  <Sun className="w-3.5 h-3.5 text-[#F5B700]" />
                  <span className="text-slate-400">العزل الحراري:</span>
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

              {/* 3D Tiltable SVG Car Stage */}
              <motion.div
                animate={{
                  rotateX: tilt.rx,
                  rotateY: tilt.ry,
                }}
                transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                style={{ transformPerspective: 900 }}
                className="relative py-4 sm:py-6 select-none"
              >
                {/* Floor LED Underglow Pool */}
                <motion.div
                  animate={{
                    background: `radial-gradient(ellipse at center, ${activeLed.glow} 0%, rgba(7,8,11,0) 70%)`,
                  }}
                  transition={{ duration: 0.45 }}
                  className="mx-auto w-[86%] h-10 -mb-6 rounded-full blur-md opacity-80"
                />

                <svg
                  viewBox="0 0 800 310"
                  className="w-full h-auto drop-shadow-[0_24px_34px_rgba(0,0,0,0.85)]"
                  role="img"
                  aria-label="معاينة تفاعلية لتظليل وإضاءة السيارة"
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
                      <stop offset="0%" stopColor={activeLed.primary} stopOpacity="0.55" />
                      <stop offset="100%" stopColor={activeLed.primary} stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Ground Horizon Line */}
                  <line x1="40" y1="262" x2="760" y2="262" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />

                  {/* Headlight Projection Cone (Left side = front of car facing left) */}
                  <motion.polygon
                    points="115,175 10,145 10,225"
                    fill={`url(#headBeam)`}
                    animate={{ opacity: [0.65, 0.95, 0.65] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                  />

                  {/* Main Car Silhouette Body */}
                  <path
                    d="M 105 215 L 95 182 Q 98 156 135 148 L 245 126 Q 315 78 430 74 Q 535 72 622 122 L 692 135 Q 716 144 714 176 L 705 215 Q 695 228 672 228 L 642 228 A 54 54 0 0 0 534 228 L 284 228 A 54 54 0 0 0 176 228 L 124 228 Q 108 228 105 215 Z"
                    fill="url(#carBodyGrad)"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="2"
                  />

                  {/* Cabin Seats Visible Through Glass */}
                  <g opacity="0.9">
                    <path
                      d="M 358 134 L 382 96 Q 392 92 400 100 L 392 134 Z"
                      fill={activeSeat.fill}
                    />
                    <path
                      d="M 480 134 L 502 98 Q 512 94 520 102 L 512 134 Z"
                      fill={activeSeat.fill}
                    />
                  </g>

                  {/* Dynamic Tinted Windows */}
                  <motion.path
                    d="M 264 128 Q 324 85 426 83 L 434 134 L 254 134 Z"
                    fill="#04060A"
                    stroke="url(#chromeTrim)"
                    strokeWidth="1.5"
                    animate={{ fillOpacity: activeTint.opacity }}
                    transition={{ duration: 0.35 }}
                  />
                  <motion.path
                    d="M 448 83 Q 528 84 600 122 L 594 134 L 448 134 Z"
                    fill="#04060A"
                    stroke="url(#chromeTrim)"
                    strokeWidth="1.5"
                    animate={{ fillOpacity: activeTint.opacity }}
                    transition={{ duration: 0.35 }}
                  />

                  {/* Subtle Glass Reflection Sheen */}
                  <path
                    d="M 285 124 L 340 88 L 366 88 L 315 124 Z"
                    fill="rgba(255,255,255,0.12)"
                  />

                  {/* Ambient Cabin LED Strip */}
                  <motion.line
                    x1="270"
                    y1="142"
                    x2="585"
                    y2="142"
                    stroke={activeLed.primary}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    animate={{ opacity: [0.55, 1, 0.55] }}
                    transition={{ duration: 2.2, repeat: Infinity }}
                  />

                  {/* Body Character Crease & Door Handles */}
                  <path
                    d="M 162 172 Q 390 158 672 162"
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1.5"
                  />
                  <rect x="405" y="152" width="24" height="5" rx="2.5" fill="url(#chromeTrim)" />
                  <rect x="528" y="152" width="24" height="5" rx="2.5" fill="url(#chromeTrim)" />

                  {/* Side Mirror */}
                  <path
                    d="M 272 132 L 296 128 L 298 142 L 274 142 Z"
                    fill="#1E293B"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="1"
                  />

                  {/* Front LED Headlight Cluster */}
                  <motion.path
                    d="M 102 165 L 154 156 L 146 174 L 99 178 Z"
                    fill={activeLed.primary}
                    animate={{
                      filter: `drop-shadow(0 0 10px ${activeLed.primary})`,
                    }}
                  />

                  {/* Rear LED Taillight */}
                  <path
                    d="M 684 144 L 712 152 L 708 168 L 678 162 Z"
                    fill="#EF4444"
                    style={{ filter: 'drop-shadow(0 0 8px rgba(239,68,68,0.8))' }}
                  />

                  {/* Front Wheel & Alloy Rim */}
                  <g transform="translate(230, 224)">
                    <circle r="44" fill="#090B10" stroke="#1E293B" strokeWidth="4" />
                    <circle r="30" fill="#111827" stroke="url(#chromeTrim)" strokeWidth="2.5" />
                    <motion.g
                      animate={{ rotate: 360 }}
                      transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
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

                  {/* Rear Wheel & Alloy Rim */}
                  <g transform="translate(588, 224)">
                    <circle r="44" fill="#090B10" stroke="#1E293B" strokeWidth="4" />
                    <circle r="30" fill="#111827" stroke="url(#chromeTrim)" strokeWidth="2.5" />
                    <motion.g
                      animate={{ rotate: 360 }}
                      transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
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

                  {/* Dashcam Mini Sensor near Windshield */}
                  <circle cx="310" cy="96" r="3.5" fill="#38BDF8" />
                </svg>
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
                        onClick={() => setTint(opt.value)}
                        className={`relative rounded-xl py-2 px-1 text-[11px] sm:text-xs font-bold transition-all ${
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
                          onClick={() => setLed(key)}
                          className={`flex items-center justify-center gap-1 rounded-xl py-2 px-1.5 text-[10.5px] sm:text-[11px] whitespace-nowrap font-bold border transition-all ${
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
                          onClick={() => setSeat(key)}
                          className={`flex items-center justify-center gap-1.5 rounded-xl py-2 px-2 text-[11px] font-bold border transition-all ${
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
