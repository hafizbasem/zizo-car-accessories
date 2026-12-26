import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ThermometerSun, Wind, Sparkles, ArrowUpLeft, Clock, Wrench } from 'lucide-react';
import { KineticHeadline } from './MotionPrimitives';

const HEAT_TINT_LEVELS = [
  { pct: 0, label: 'بدون عازل ٠٪', reduction: 4, acGain: '١٠٪' },
  { pct: 30, label: 'تظليل ٣٠٪', reduction: 14, acGain: '٣٥٪' },
  { pct: 50, label: 'تظليل ٥٠٪', reduction: 23, acGain: '٥٨٪' },
  { pct: 70, label: 'عازل ٧٠٪', reduction: 31, acGain: '٧٨٪' },
];

const DIAGNOSTICS = [
  {
    id: 'heat',
    chip: 'حرارة الشمس متعبة',
    title: 'الحل: التظليل والعازل الحراري مع تجهيز الزجاج',
    detail:
      'نركب لك عازل حراري يحجب حرارة شمس مكة ويحمي ديكور التابلوه والمقاعد من التشقق، مع تنظيف كامل للزجاج قبل وبعد.',
    serviceName: 'التظليل والعازل الحراري',
    time: '٤٥ – ٧٥ دقيقة',
    tags: ['عزل حراري فعّال', 'فحص شفافية الرؤية'],
  },
  {
    id: 'dashcam',
    chip: 'أحتاج توثيق الطريق',
    title: 'الحل: داش كام أمامية وخلفية بأسلاك مخفية',
    detail:
      'توثيق مستمر لحماية حقك أثناء القيادة والوقوف، مع تمديد مخفي كامل داخل البطانات وربط التطبيق بهاتفك.',
    serviceName: 'تركيب الداش كام والإلكترونيات',
    time: '٣٥ – ٦٠ دقيقة',
    tags: ['تمديد مخفي', 'اختبار قبل التسليم'],
  },
  {
    id: 'seats',
    chip: 'أجدد مقصورة السيارة',
    title: 'الحل: تلبيسات مراتب مبطنة ومخدات رقبة + ديكورات',
    detail:
      'اختر بين العنابي الملكي أو الأسود أو الرمادي المبطن مع مخدات رقبة مريحة، كما تتوفر فتحات مكيف وقطع ديكور مغلفة.',
    serviceName: 'تلبيسات المراتب ومخدات الرقبة',
    time: '٣٠ – ٥٠ دقيقة',
    tags: ['عنابي · أسود · رمادي', 'تركيب مشدود'],
  },
  {
    id: 'led',
    chip: 'الإضاءة الليلية ضعيفة',
    title: 'الحل: ترقية لمبات LED ساطعة وإضاءات محيطية',
    detail:
      'رؤية أوضح على الطرق السريعة وداخل الأحياء مع إضاءات داخلية عصرية واختبار وزن الإضاءة فور التركيب.',
    serviceName: 'إضاءات LED والأنظمة الصوتية',
    time: '٢٥ – ٤٥ دقيقة',
    tags: ['سطوع أبيض ناصع', 'استهلاك منخفض'],
  },
  {
    id: 'care',
    chip: 'بقع أو بهتان بالسيارة',
    title: 'الحل: باقة العناية (777Wax · Dasty · WD-40)',
    detail:
      'منظفات أصلية لإزالة الملصقات والدهون مع شامبو وواكس تلميع يعيدان لمعان البودي والتابلوه بسرعة.',
    serviceName: 'منتجات العناية والتلميع',
    time: 'فوري بالموقع',
    tags: ['777Wax', 'Dasty', 'WD-40'],
  },
  {
    id: 'oil',
    chip: 'حان موعد تغيير الزيت',
    title: 'الحل: تغيير زيت سريع مع فني مختص وموقف خاص',
    detail:
      'اختصر مشوارك وادمج تغيير الزيت مع أي إكسسوار تحتاجه في زيارة واحدة مجدولة بدون انتظار.',
    serviceName: 'تغيير الزيوت والخدمات السريعة',
    time: '٢٠ – ٣٠ دقيقة',
    tags: ['صيانة بالموقع', 'أولوية للموعد'],
  },
];

export function MakkahHeatAndMatcher({
  onSelectRecommendation,
}: {
  onSelectRecommendation: (serviceTitle: string) => void;
}) {
  const [outsideTemp, setOutsideTemp] = useState(45);
  const [tintIdx, setTintIdx] = useState(2);
  const [selectedDiag, setSelectedDiag] = useState(DIAGNOSTICS[0].id);

  const activeLevel = HEAT_TINT_LEVELS[tintIdx];
  // Parked cabin easily gets +18C above ambient in Makkah sun without tint
  const rawCabinTemp = outsideTemp + 19;
  const protectedCabinTemp = Math.max(24, rawCabinTemp - activeLevel.reduction);
  const activeDiag = DIAGNOSTICS.find((d) => d.id === selectedDiag) ?? DIAGNOSTICS[0];

  return (
    <section className="py-12 sm:py-20 px-4 sm:px-6 relative">
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-orange-500/15 border border-orange-400/30 px-3.5 py-1 text-xs font-bold text-orange-300 mb-3">
            <ThermometerSun className="w-3.5 h-3.5" />
            <span>أدوات تفاعلية مصممة لأجواء مكة</span>
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-black text-white">
            <KineticHeadline text="مختبر الحرارة والمستشار الذكي لسيارتك" />
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Card 1: Makkah Thermal Calculator */}
          <div className="lg:col-span-6 rounded-3xl glass-panel border border-white/15 p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="font-display text-base sm:text-xl font-extrabold text-white flex items-center gap-2 whitespace-nowrap">
                  <ThermometerSun className="w-5 h-5 text-[#F5B700] shrink-0" />
                  <span>حاسبة الحرارة</span>
                </h3>
                <span className="whitespace-nowrap shrink-0 rounded-full bg-[#F5B700]/15 text-[#FFD54F] px-3 py-1 text-xs font-bold">
                  حرارة الخارج: {outsideTemp}°م
                </span>
              </div>

              {/* Sun Temperature Range Slider */}
              <div className="mb-5">
                <label
                  htmlFor="makkah-temp-range"
                  className="flex items-center justify-between text-xs text-slate-300 mb-2"
                >
                  <span>درجة الحرارة المتوقعة في مكة:</span>
                  <span className="font-bold text-orange-300">{outsideTemp}° مئوية</span>
                </label>
                <input
                  id="makkah-temp-range"
                  type="range"
                  min={36}
                  max={50}
                  value={outsideTemp}
                  onChange={(e) => setOutsideTemp(Number(e.target.value))}
                  className="w-full accent-[#F5B700] cursor-pointer h-3 rounded-lg bg-white/10"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1.5 px-0.5">
                  <span>٣٦°م</span>
                  <span>٤٣°م</span>
                  <span>٥٠°م (الذروة)</span>
                </div>
              </div>

              {/* Tint Level Selector */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 mb-5">
                {HEAT_TINT_LEVELS.map((lvl, idx) => (
                  <button
                    key={lvl.pct}
                    type="button"
                    onClick={() => setTintIdx(idx)}
                    className={`rounded-xl py-2.5 px-2 text-xs font-bold border transition-all min-h-[42px] ${
                      tintIdx === idx
                        ? 'bg-[#F5B700] text-[#07080B] border-[#F5B700]'
                        : 'bg-white/[0.04] text-slate-300 border-white/10 hover:border-white/25'
                    }`}
                  >
                    {lvl.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Animated Thermal Telemetry Bars */}
            <div className="rounded-2xl bg-[#07080B]/80 border border-white/10 p-4 space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400">داخل السيارة بدون عازل تحت الشمس</span>
                  <span className="font-bold text-orange-400">{rawCabinTemp}°م</span>
                </div>
                <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    animate={{ width: `${Math.min(100, (rawCabinTemp / 75) * 100)}%` }}
                    className="h-full rounded-full bg-gradient-to-l from-red-500 to-orange-400"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-200 font-semibold">
                    بعد {activeLevel.label} من زيزو
                  </span>
                  <span className="font-display font-black text-emerald-400 text-sm">
                    {protectedCabinTemp}°م
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    animate={{ width: `${Math.min(100, (protectedCabinTemp / 75) * 100)}%` }}
                    transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                    className="h-full rounded-full bg-gradient-to-l from-emerald-400 to-[#60A5FA]"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-slate-300">
                  <Wind className="w-4 h-4 text-[#60A5FA]" />
                  <span>سرعة تبريد المكيف المتوقعة:</span>
                </span>
                <span className="font-display font-black text-[#FFD54F]">
                  أسرع بنسبة {activeLevel.acGain}
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Smart Car Need Matcher */}
          <div className="lg:col-span-6 rounded-3xl glass-panel border border-white/15 p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-lg sm:text-xl font-extrabold text-white flex items-center gap-2 mb-2">
                <Wrench className="w-5 h-5 text-[#60A5FA]" />
                <span>اختر احتياج سيارتك وسنرشح لك الحل فوراً</span>
              </h3>
              <p className="text-xs text-slate-400 mb-4">
                اضغط على ما تحتاجه الآن لعرض الترشيح المناسب وإضافته لحجزك بضغطة واحدة.
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {DIAGNOSTICS.map((diag) => {
                  const active = selectedDiag === diag.id;
                  return (
                    <button
                      key={diag.id}
                      type="button"
                      onClick={() => setSelectedDiag(diag.id)}
                      className={`rounded-full px-3.5 py-2 text-xs font-bold border transition-all min-h-[44px] ${
                        active
                          ? 'bg-[#2563EB] text-white border-[#60A5FA] shadow-[0_0_18px_rgba(37,99,235,0.45)]'
                          : 'bg-white/[0.04] text-slate-300 border-white/10 hover:border-white/25'
                      }`}
                    >
                      {diag.chip}
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeDiag.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="rounded-2xl glass-amber p-4 sm:p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="font-display text-base sm:text-lg font-black text-white">
                    {activeDiag.title}
                  </div>
                  <Sparkles className="w-5 h-5 text-[#F5B700] shrink-0" />
                </div>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {activeDiag.detail}
                </p>

                <div className="flex flex-wrap items-center gap-1.5">
                  {activeDiag.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-[#07080B]/70 border border-white/10 px-2.5 py-1 text-[11px] font-semibold text-[#FFD54F]"
                    >
                      {tag}
                    </span>
                  ))}
                  <span className="inline-flex items-center gap-1 text-[11px] text-slate-300 ms-auto">
                    <Clock className="w-3.5 h-3.5 text-[#60A5FA]" />
                    <span>{activeDiag.time}</span>
                  </span>
                </div>

                <a
                  href="#booking"
                  onClick={() => onSelectRecommendation(activeDiag.serviceName)}
                  className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#F5B700] hover:bg-[#FFD54F] text-[#07080B] font-display font-extrabold text-xs sm:text-sm py-3 px-4 transition-colors min-h-[44px]"
                >
                  <span>أضف هذه التوصية لحجزي الآن</span>
                  <ArrowUpLeft className="w-4 h-4" />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
