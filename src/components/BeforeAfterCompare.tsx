import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { MoveHorizontal, Sparkles, SunDim } from 'lucide-react';
import { KineticHeadline } from './MotionPrimitives';

export function BeforeAfterCompare() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [split, setSplit] = useState(52);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(8, Math.min(92, rawPct));
    setSplit(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => setDragging(false);

  return (
    <section id="compare" className="py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden">
      <div className="mx-auto max-w-5xl">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#2563EB]/15 border border-[#2563EB]/30 px-3.5 py-1 text-xs font-bold text-[#93C5FD] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>مقارنة تفاعلية باللمس</span>
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-black text-white">
            <KineticHeadline text="اسحب الشريط وشاهد الفرق قبل وبعد لمسة زيزو" />
          </h2>
          <p className="mt-3 text-sm text-slate-400">
            قارن بين الزجاج المكشوف لأشعة الشمس والمقصورة العادية مقابل العازل الحراري والإضاءة المحدثة.
          </p>
        </div>

        {/* Interactive Split Comparison Box */}
        <div
          ref={containerRef}
          dir="ltr"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative h-[300px] sm:h-[400px] rounded-3xl overflow-hidden glass-panel border border-white/15 select-none touch-none cursor-ew-resize"
        >
          {/* Layer 1: AFTER (Left to full width base) */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0B1221] via-[#0E172A] to-[#07080B] flex items-center justify-center p-6">
            <div className="w-full max-w-2xl">
              <svg viewBox="0 0 680 280" className="w-full h-auto">
                <defs>
                  <radialGradient id="afterGlow" cx="50%" cy="50%" r="55%">
                    <stop offset="0%" stopColor="rgba(245,183,0,0.32)" />
                    <stop offset="100%" stopColor="rgba(7,8,11,0)" />
                  </radialGradient>
                </defs>
                <ellipse cx="340" cy="210" rx="280" ry="50" fill="url(#afterGlow)" />
                {/* Sleek Protected Cabin & Tinted Windshield */}
                <path
                  d="M 80 190 Q 130 95 270 82 L 445 82 Q 555 95 600 190 Z"
                  fill="#0A0F1A"
                  stroke="#F5B700"
                  strokeWidth="2.5"
                />
                {/* Deep Ceramic Tint */}
                <path
                  d="M 115 180 Q 160 105 275 94 L 440 94 Q 530 105 568 180 Z"
                  fill="#04070D"
                  fillOpacity="0.9"
                />
                {/* Cabin Ambient Light Strip */}
                <line
                  x1="135"
                  y1="176"
                  x2="545"
                  y2="176"
                  stroke="#2563EB"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                {/* Quilted Luxury Maroon Seats */}
                <rect x="200" y="122" width="85" height="68" rx="14" fill="#7F1D1D" stroke="#F5B700" strokeWidth="1.5" />
                <rect x="395" y="122" width="85" height="68" rx="14" fill="#7F1D1D" stroke="#F5B700" strokeWidth="1.5" />
                {/* Dashcam unit */}
                <rect x="326" y="96" width="28" height="14" rx="4" fill="#1E293B" stroke="#60A5FA" strokeWidth="1.5" />
                <circle cx="340" cy="103" r="3" fill="#38BDF8" />
                {/* LED Headlights */}
                <rect x="85" y="196" width="88" height="14" rx="7" fill="#FFFBEB" />
                <rect x="507" y="196" width="88" height="14" rx="7" fill="#FFFBEB" />
              </svg>
            </div>

            <div
              dir="rtl"
              className="absolute bottom-4 right-4 rounded-2xl bg-[#07080B]/85 border border-[#F5B700]/40 px-3.5 py-2 text-xs"
            >
              <div className="font-display font-bold text-[#FFD54F]">بعد لمسة زيزو</div>
              <div className="text-slate-300 text-[11px]">عزل حراري ٩٤٪ + إضاءة LED + تلبيسات فاخرة</div>
            </div>
          </div>

          {/* Layer 2: BEFORE (Clipped by split percentage) */}
          <div
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            className="absolute inset-0 bg-gradient-to-br from-[#2B1D14] via-[#1E1A18] to-[#111216] flex items-center justify-center p-6"
          >
            <div className="w-full max-w-2xl opacity-90">
              <svg viewBox="0 0 680 280" className="w-full h-auto">
                {/* Harsh Solar Glare */}
                <circle cx="520" cy="52" r="46" fill="rgba(251,146,60,0.35)" />
                <path
                  d="M 80 190 Q 130 95 270 82 L 445 82 Q 555 95 600 190 Z"
                  fill="#262626"
                  stroke="#71717A"
                  strokeWidth="2"
                />
                {/* Untinted hot glass */}
                <path
                  d="M 115 180 Q 160 105 275 94 L 440 94 Q 530 105 568 180 Z"
                  fill="#FED7AA"
                  fillOpacity="0.22"
                />
                {/* Plain worn seats */}
                <rect x="200" y="122" width="85" height="68" rx="14" fill="#3F3F46" />
                <rect x="395" y="122" width="85" height="68" rx="14" fill="#3F3F46" />
                {/* Halogen dim headlights */}
                <rect x="85" y="196" width="88" height="14" rx="7" fill="#FDE68A" fillOpacity="0.45" />
                <rect x="507" y="196" width="88" height="14" rx="7" fill="#FDE68A" fillOpacity="0.45" />
              </svg>
            </div>

            <div
              dir="rtl"
              className="absolute bottom-4 left-4 rounded-2xl bg-[#07080B]/85 border border-white/20 px-3.5 py-2 text-xs"
            >
              <div className="font-display font-bold text-orange-300 flex items-center gap-1.5">
                <SunDim className="w-3.5 h-3.5" />
                <span>قبل التجهيز</span>
              </div>
              <div className="text-slate-300 text-[11px]">حرارة مباشرة · إضاءة باهتة · مقاعد مكشوفة</div>
            </div>
          </div>

          {/* Draggable Divider Line & Handle with Live Telemetry Badge */}
          <div
            style={{ left: `${split}%` }}
            className="absolute inset-y-0 -translate-x-1/2 w-[3px] bg-gradient-to-b from-[#F5B700] via-white to-[#2563EB] shadow-[0_0_20px_rgba(245,183,0,0.9)] pointer-events-none"
          >
            <div className="absolute top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#07080B]/90 border border-[#F5B700]/60 px-2.5 py-0.5 text-[10px] font-display font-bold text-[#FFD54F] whitespace-nowrap">
              {Math.round(split)}%
            </div>
            <motion.div
              animate={{ scale: dragging ? 1.15 : 1 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-[#F5B700] text-[#07080B] flex items-center justify-center shadow-[0_0_24px_rgba(245,183,0,0.85)] border-2 border-white"
            >
              <MoveHorizontal className="w-5 h-5" />
            </motion.div>
          </div>
        </div>

        {/* Quick Mobile Tap Presets */}
        <div className="mt-4 flex items-center justify-center gap-2">
          {[
            { label: 'عرض قبل', val: 85 },
            { label: 'مقارنة ٥٠٪', val: 50 },
            { label: 'عرض بعد', val: 15 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setSplit(preset.val)}
              className="rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/10 px-3.5 py-1.5 text-xs font-semibold text-slate-300 transition-colors"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
