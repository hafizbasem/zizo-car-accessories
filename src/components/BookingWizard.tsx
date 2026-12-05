import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Car,
  Check,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Sparkles,
  Clock,
} from 'lucide-react';
import { BUSINESS, SERVICES } from '../data/business';
import { KineticHeadline } from './MotionPrimitives';
import { triggerHaptic } from '../utils/haptics';

const VEHICLE_TYPES = [
  { id: 'سيدان', label: 'سيدان', desc: 'كامري · كورولا · أكورد · ألتيما' },
  { id: 'SUV', label: 'دفع رباعي SUV', desc: 'لاندكروزر · باترول · تاهو · يوكن' },
  { id: 'كروس أوفر', label: 'كروس أوفر', desc: 'راف ٤ · توسان · سبورتاج · مازدا' },
  { id: 'بيك أب / فان', label: 'بيك أب / عائلي', desc: 'هايلكس · سييرا · ستاريا · إنوفا' },
];

const PACKAGE_TIERS = [
  {
    id: 'الباقة الأساسية',
    title: 'الباقة الأساسية',
    desc: 'تركيب نظيف وسريع لخدمة واحدة أو منتج محدد.',
  },
  {
    id: 'باقة التميز (الأكثر طلباً)',
    title: 'باقة التميز — الأكثر طلباً',
    desc: 'دمج خدمتين أو أكثر مع فحص شامل وأولوية دخول بالموعد.',
  },
  {
    id: 'باقة الحماية الشاملة',
    title: 'باقة الحماية الشاملة',
    desc: 'تجهيز متكامل (تظليل + إلكترونيات + عناية وداخلية) بتجربة VIP.',
  },
];

const TIME_SLOTS = [
  'الفترة الصباحية (٨:٠٠ ص – ١٢:٠٠ م)',
  'فترة العصر (٤:٠٠ م – ٨:٠٠ م)',
  'الفترة المسائية (٨:٠٠ م – ١٢:٣٠ ص)',
];

export function BookingWizard({ preselectedService }: { preselectedService: string | null }) {
  const [step, setStep] = useState(1);
  const [vehicle, setVehicle] = useState('سيدان');
  const [selectedServices, setSelectedServices] = useState<string[]>([SERVICES[0].title]);
  const [tier, setTier] = useState(PACKAGE_TIERS[1].id);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [carModel, setCarModel] = useState('');
  const [customerName, setCustomerName] = useState('');

  useEffect(() => {
    if (preselectedService) {
      setSelectedServices((prev) =>
        prev.includes(preselectedService) ? prev : [...prev, preselectedService]
      );
      setStep(2);
    }
  }, [preselectedService]);

  const toggleService = (title: string) => {
    triggerHaptic(8);
    setSelectedServices((prev) => {
      if (prev.includes(title)) {
        return prev.length > 1 ? prev.filter((item) => item !== title) : prev;
      }
      return [...prev, title];
    });
  };

  const estimatedMinutes = selectedServices.length * 35;

  const whatsappMessage = [
    `السلام عليكم ورحمة الله، أرغب بحجز موعد وتجهيز سيارة لدى *${BUSINESS.name}* (مكة المكرمة):`,
    ``,
    `• *الاسم:* ${customerName.trim() || 'عميل جديد'}`,
    `• *فئة السيارة:* ${vehicle}${carModel.trim() ? ` (${carModel.trim()})` : ''}`,
    `• *الخدمات المطلوبة:* ${selectedServices.join(' + ')}`,
    `• *الباقة المختارة:* ${tier}`,
    `• *الفترة المفضلة:* ${timeSlot}`,
    ``,
    `يرجى تأكيد الموعد وإفادتي بالتكلفة التقديرية قبل الحضور. شكراً لكم.`,
  ].join('\n');

  const whatsappUrl = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <section id="booking" className="scroll-mt-24 py-16 sm:py-24 px-4 sm:px-6 relative">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-8 sm:mb-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#F5B700]/15 border border-[#F5B700]/30 px-3.5 py-1 text-xs font-bold text-[#FFD54F] mb-3">
            <Calendar className="w-3.5 h-3.5" />
            <span>حجز موعد بالواتساب خلال ٣٠ ثانية</span>
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-black text-white">
            <KineticHeadline text="صمّم باقتك واحجز موعدك بدون انتظار" />
          </h2>
          <p className="mt-3 text-sm text-slate-400">
            اختر سيارتك والخدمات المطلوبة لنؤكد لك الوقت والسعر الواضح قبل وصولك للورشة.
          </p>
        </div>

        <div className="rounded-3xl glass-panel border border-white/15 p-5 sm:p-8 shadow-2xl overflow-hidden">
          {/* Progress Steps Bar + Live Workshop Duration Telemetry */}
          <div className="mb-7">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-400 mb-2">
              <div className="flex items-center gap-2">
                <span>الخطوة {step} من ٤</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/5 border border-white/10 px-2.5 py-0.5 text-[11px] text-[#60A5FA]">
                  <Clock className="w-3 h-3" />
                  <span>الوقت التقديري: ~{estimatedMinutes} د</span>
                </span>
              </div>
              <span className="text-[#FFD54F]">
                {step === 1 && 'نوع السيارة'}
                {step === 2 && 'اختيار الخدمات'}
                {step === 3 && 'مستوى الباقة'}
                {step === 4 && 'الموعد والإرسال'}
              </span>
            </div>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                animate={{ width: `${(step / 4) * 100}%` }}
                transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                className="h-full rounded-full bg-gradient-to-l from-[#F5B700] to-[#FFD54F]"
              />
            </div>
          </div>

          {/* Step Content */}
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <h3 className="font-display text-lg font-extrabold text-white flex items-center gap-2">
                  <Car className="w-5 h-5 text-[#F5B700]" />
                  <span>ما هي فئة سيارتك؟</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {VEHICLE_TYPES.map((v) => {
                    const active = vehicle === v.id;
                    return (
                      <motion.button
                        key={v.id}
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setVehicle(v.id)}
                        className={`text-start rounded-2xl p-4 border transition-all ${
                          active
                            ? 'glass-amber border-[#F5B700] shadow-[0_0_24px_rgba(245,183,0,0.2)]'
                            : 'bg-white/[0.03] border-white/10 hover:border-white/25'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display font-bold text-base text-white">
                            {v.label}
                          </span>
                          {active && (
                            <span className="h-6 w-6 rounded-full bg-[#F5B700] text-[#07080B] flex items-center justify-center">
                              <Check className="w-3.5 h-3.5" />
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-slate-400">{v.desc}</p>
                      </motion.button>
                    );
                  })}
                </div>

                <div>
                  <label className="block text-xs text-slate-300 font-semibold mb-1.5">
                    موديل السيارة (اختياري — مثال: كامري ٢٠٢٤)
                  </label>
                  <input
                    type="text"
                    value={carModel}
                    onChange={(e) => setCarModel(e.target.value)}
                    placeholder="اكتب نوع وموديل سيارتك..."
                    className="w-full rounded-2xl bg-[#0B0E16] border border-white/25 focus:border-[#F5B700] px-4 py-3 text-sm text-white placeholder:text-slate-400 outline-none transition-colors min-h-[48px]"
                  />
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <h3 className="font-display text-lg font-extrabold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#F5B700]" />
                  <span>اختر الخدمات المطلوبة (يمكنك اختيار أكثر من خدمة)</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SERVICES.map((srv) => {
                    const active = selectedServices.includes(srv.title);
                    return (
                      <motion.button
                        key={srv.id}
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        onClick={() => toggleService(srv.title)}
                        className={`text-start rounded-2xl p-3.5 border flex items-center justify-between gap-2 transition-all ${
                          active
                            ? 'glass-amber border-[#F5B700]'
                            : 'bg-white/[0.03] border-white/10 hover:border-white/25'
                        }`}
                      >
                        <div>
                          <div className="font-display font-bold text-sm text-white">
                            {srv.title}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-0.5">{srv.duration}</div>
                        </div>
                        <span
                          className={`h-6 w-6 rounded-full flex items-center justify-center shrink-0 border ${
                            active
                              ? 'bg-[#F5B700] border-[#F5B700] text-[#07080B]'
                              : 'border-white/20 text-transparent'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <h3 className="font-display text-lg font-extrabold text-white">
                  اختر مستوى الباقة المناسب لك
                </h3>
                <div className="space-y-3">
                  {PACKAGE_TIERS.map((pkg) => {
                    const active = tier === pkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setTier(pkg.id)}
                        className={`w-full text-start rounded-2xl p-4 border flex items-center justify-between gap-3 transition-all ${
                          active
                            ? 'glass-amber border-[#F5B700]'
                            : 'bg-white/[0.03] border-white/10 hover:border-white/25'
                        }`}
                      >
                        <div>
                          <div className="font-display font-bold text-sm sm:text-base text-white">
                            {pkg.title}
                          </div>
                          <div className="text-xs text-slate-300 mt-1">{pkg.desc}</div>
                        </div>
                        <span
                          className={`h-6 w-6 rounded-full flex items-center justify-center shrink-0 border ${
                            active
                              ? 'bg-[#F5B700] border-[#F5B700] text-[#07080B]'
                              : 'border-white/20 text-transparent'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step-4"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <h3 className="font-display text-lg font-extrabold text-white">
                  اختر الفترة المناسبة لحضورك (مكة المكرمة)
                </h3>
                <div className="grid grid-cols-1 gap-2.5">
                  {TIME_SLOTS.map((slot) => {
                    const active = timeSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`text-start rounded-2xl px-4 py-3 border text-sm font-bold flex items-center justify-between transition-all ${
                          active
                            ? 'glass-amber border-[#F5B700] text-white'
                            : 'bg-white/[0.03] border-white/10 text-slate-300'
                        }`}
                      >
                        <span>{slot}</span>
                        {active && <Check className="w-4 h-4 text-[#F5B700]" />}
                      </button>
                    );
                  })}
                </div>

                <div>
                  <label className="block text-xs text-slate-300 font-semibold mb-1.5">
                    اسمك الكريم (اختياري)
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="أدخل اسمك لتأكيد الحجز..."
                    className="w-full rounded-2xl bg-[#0B0E16] border border-white/25 focus:border-[#F5B700] px-4 py-3 text-sm text-white placeholder:text-slate-400 outline-none transition-colors min-h-[48px]"
                  />
                </div>

                {/* Live Summary Card */}
                <div className="rounded-2xl bg-[#07080B]/80 border border-[#F5B700]/30 p-4 text-xs sm:text-sm space-y-1.5">
                  <div className="font-display font-bold text-[#FFD54F] mb-1">
                    ملخص طلب الموعد:
                  </div>
                  <div className="text-slate-300">
                    <span className="text-slate-500">السيارة:</span> {vehicle}{' '}
                    {carModel ? `(${carModel})` : ''}
                  </div>
                  <div className="text-slate-300">
                    <span className="text-slate-500">الخدمات:</span> {selectedServices.join(' · ')}
                  </div>
                  <div className="text-slate-300">
                    <span className="text-slate-500">الباقة:</span> {tier}
                  </div>
                  <div className="text-slate-300">
                    <span className="text-slate-500">الموعد المفضل:</span> {timeSlot}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Wizard Navigation Buttons */}
          <div
            className={`mt-7 pt-5 border-t border-white/10 flex gap-3 ${
              step === 4
                ? 'flex-col-reverse sm:flex-row sm:items-center sm:justify-between'
                : 'items-center justify-between'
            }`}
          >
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-white/[0.06] hover:bg-white/10 text-slate-200 font-bold text-sm px-4 py-3 transition-colors min-h-[44px]"
              >
                <ChevronRight className="w-4 h-4" />
                <span>السابق</span>
              </button>
            ) : (
              <div />
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-[#F5B700] hover:bg-[#FFD54F] text-[#07080B] font-display font-extrabold text-sm px-6 py-3 transition-colors shadow-[0_0_20px_rgba(245,183,0,0.35)] min-h-[44px]"
              >
                <span>التالي</span>
                <ChevronLeft className="w-4 h-4" />
              </button>
            ) : (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-emerald-500 to-emerald-400 text-[#04120B] font-display font-black text-sm sm:text-base px-5 py-3.5 shadow-[0_0_25px_rgba(16,185,129,0.45)] hover:brightness-105 transition-all min-h-[48px]"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span>إرسال وحجز الموعد عبر واتساب</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
