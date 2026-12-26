import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  MapPin,
  Phone,
  Clock,
  CreditCard,
  ShieldCheck,
  Navigation,
  MessageCircle,
  CalendarCheck,
  Camera,
  ArrowUp,
  LayoutGrid,
  Sparkles,
  X,
} from 'lucide-react';
import { BUSINESS, QUALITY_CHARTER } from '../data/business';
import { getMakkahOpenStatus } from '../utils/hours';
import { KineticHeadline } from './MotionPrimitives';
import { triggerHaptic } from '../utils/haptics';

const QUICK_SHEET_LINKS = [
  { href: '#studio', label: 'الاستوديو ٣٦٠°' },
  { href: '#services', label: 'الخدمات السبع' },
  { href: '#compare', label: 'قبل وبعد' },
  { href: '#catalog', label: 'كتالوج المنتجات' },
  { href: '#booking', label: 'حاسبة الباقات والموعد' },
  { href: '#location', label: 'الموقع وساعات العمل' },
];

export function QualityAndLocationFooter() {
  const status = getMakkahOpenStatus();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Quality Charter Section */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 relative border-t border-white/10 bg-[#0A0D14]/70">
        <div className="mx-auto max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1 text-xs font-bold text-emerald-300 mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>التزامنا نحو كل عميل</span>
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-black text-white">
              <KineticHeadline text="ميثاق الجودة والوضوح في زيزو" />
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {QUALITY_CHARTER.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="rounded-3xl glass-panel p-5 border border-white/10 hover:border-[#F5B700]/40 transition-colors"
              >
                <div className="font-display text-2xl font-black amber-text-gradient mb-2">
                  {item.step}
                </div>
                <h3 className="font-display text-base font-extrabold text-white mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Makkah Location & Contact Section */}
      <section id="location" className="scroll-mt-24 py-16 sm:py-24 px-4 sm:px-6 pb-28 sm:pb-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Business Details Card */}
            <div className="lg:col-span-6 rounded-3xl glass-panel p-6 sm:p-8 border border-white/15 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs mb-4">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      status.isOpen ? 'bg-emerald-400' : 'bg-amber-400'
                    }`}
                  />
                  <span className="font-bold text-white">{status.label}</span>
                  <span className="text-slate-400">· {status.sublabel}</span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
                  تفضل بزيارتنا في {BUSINESS.city}
                </h2>

                <div className="mt-6 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#F5B700] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white">العنوان</div>
                      <div className="text-slate-300 mt-0.5">{BUSINESS.address}</div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        رمز الموقع: {BUSINESS.plusCode}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#60A5FA] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white">ساعات العمل</div>
                      <div className="mt-1 space-y-0.5 text-slate-300">
                        {BUSINESS.hours.map((h) => (
                          <div key={h.day} className="flex items-center gap-3 text-xs sm:text-sm">
                            <span className="text-slate-400">{h.day}:</span>
                            <span className="font-semibold text-white">{h.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white">الهاتف والواتساب</div>
                      <a
                        href={BUSINESS.phoneHref}
                        dir="ltr"
                        className="inline-block mt-0.5 text-[#FFD54F] font-bold hover:underline"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CreditCard className="w-5 h-5 text-[#F5B700] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white">وسائل الدفع والمزايا</div>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {BUSINESS.payments.map((pay) => (
                          <span
                            key={pay}
                            className="rounded-lg bg-white/[0.05] border border-white/10 px-2.5 py-1 text-xs text-slate-200"
                          >
                            {pay}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <a
                  href={BUSINESS.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F5B700] hover:bg-[#FFD54F] text-[#07080B] font-display font-extrabold text-sm py-3 px-4 transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  <span>الاتجاهات</span>
                </a>
                <a
                  href={`https://wa.me/${BUSINESS.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 font-bold text-sm py-3 px-4 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>واتساب</span>
                </a>
                <a
                  href={BUSINESS.snapchatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-yellow-400/15 hover:bg-yellow-400/25 border border-yellow-400/40 text-yellow-300 font-bold text-sm py-3 px-4 transition-colors"
                >
                  <Camera className="w-4 h-4" />
                  <span>سناب شات</span>
                </a>
              </div>
            </div>

            {/* Interactive Radar Map Card */}
            <div className="lg:col-span-6 rounded-3xl glass-panel border border-white/15 p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden min-h-[300px]">
              <div className="absolute inset-0 studio-grid opacity-60 pointer-events-none" />
              <div className="relative z-10 flex items-center justify-between text-xs text-slate-400">
                <span>خريطة الموقع · مكة المكرمة</span>
                <span dir="ltr" className="text-[#FFD54F] font-mono">
                  21.3697° N, 39.7959° E
                </span>
              </div>

              {/* Stylized Radar Pin Animation */}
              <div className="relative z-10 my-auto flex flex-col items-center justify-center py-8">
                <div className="relative flex items-center justify-center">
                  <motion.span
                    animate={{ scale: [1, 2.1], opacity: [0.6, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                    className="absolute h-16 w-16 rounded-full border border-[#F5B700]"
                  />
                  <motion.span
                    animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
                    transition={{ duration: 2.2, delay: 0.7, repeat: Infinity, ease: 'easeOut' }}
                    className="absolute h-16 w-16 rounded-full border border-[#2563EB]"
                  />
                  <div className="relative h-14 w-14 rounded-2xl bg-gradient-to-br from-[#F5B700] to-[#B45309] text-[#07080B] flex items-center justify-center shadow-[0_0_32px_rgba(245,183,0,0.6)]">
                    <MapPin className="w-7 h-7" />
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <div className="font-display font-black text-lg text-white">{BUSINESS.name}</div>
                  <div className="text-xs text-slate-400 mt-1">
                    انقر لفتح المسار المباشر عبر خرائط قوقل
                  </div>
                </div>
              </div>

              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 py-3 text-sm font-bold text-white transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#F5B700]" />
                <span>عرض ملف المتجر في خرائط قوقل</span>
              </a>
            </div>
          </div>

          <footer className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <div>© {new Date().getFullYear()} {BUSINESS.name} — مكة المكرمة. جميع الحقوق محفوظة.</div>
            <div>سناب شات: {BUSINESS.snapchatHandle}</div>
          </footer>
        </div>
      </section>

      {/* Floating Scroll-to-Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="العودة للأعلى"
            className="fixed bottom-20 sm:bottom-6 left-3.5 z-40 h-11 w-11 rounded-full bg-[#090B12]/95 backdrop-blur-xl border border-[#F5B700]/55 text-[#FFD54F] flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.8)]"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Mobile Native Bottom Sheet Quick Menu */}
      <AnimatePresence>
        {sheetOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSheetOpen(false)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:hidden"
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 240 }}
              dragElastic={{ top: 0, bottom: 0.45 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 85) setSheetOpen(false);
              }}
              onClick={(e) => e.stopPropagation()}
              className="w-full rounded-t-3xl glass-panel border-t border-[#F5B700]/35 p-5 pb-7 shadow-2xl"
            >
              <div className="mx-auto w-12 h-1.5 rounded-full bg-white/25 mb-4" />
              <div className="flex items-center justify-between mb-4">
                <div className="font-display font-extrabold text-base text-white">
                  التنقل السريع — {BUSINESS.shortName}
                </div>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  aria-label="إغلاق القائمة السريعة"
                  className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-4">
                {QUICK_SHEET_LINKS.map((lnk) => (
                  <a
                    key={lnk.href}
                    href={lnk.href}
                    onClick={() => {
                      triggerHaptic(8);
                      setSheetOpen(false);
                    }}
                    className="rounded-2xl bg-white/[0.05] hover:bg-[#F5B700]/15 border border-white/10 px-3 py-3 text-xs font-bold text-slate-200 text-center min-h-[44px] flex items-center justify-center"
                  >
                    {lnk.label}
                  </a>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
                <a
                  href={BUSINESS.phoneHref}
                  className="rounded-xl bg-white/10 py-2.5 text-xs font-bold text-white flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#F5B700]" />
                  <span>اتصال</span>
                </a>
                <a
                  href={BUSINESS.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-white/10 py-2.5 text-xs font-bold text-white flex items-center justify-center gap-1.5"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#60A5FA]" />
                  <span>الخريطة</span>
                </a>
                <a
                  href={BUSINESS.snapchatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-yellow-400/15 border border-yellow-400/30 py-2.5 text-xs font-bold text-yellow-300 flex items-center justify-center gap-1.5"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>سناب</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Mobile Bottom Thumb Action Bar (Opaque Glass — Zero Bleed-Through) */}
      <div className="fixed bottom-2.5 inset-x-2.5 z-40 sm:hidden">
        <div className="rounded-2xl bg-[#090B12]/95 backdrop-blur-xl border border-white/15 p-1.5 shadow-[0_-10px_35px_rgba(0,0,0,0.85)] grid grid-cols-4 gap-1">
          <a
            href="#booking"
            onClick={() => triggerHaptic(10)}
            className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-[#F5B700] text-[#07080B] font-display font-extrabold text-[11px] py-2 min-h-[44px]"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>احجز</span>
          </a>
          <a
            href="#services"
            onClick={() => triggerHaptic(8)}
            className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-white/[0.06] text-slate-200 font-bold text-[11px] py-2 min-h-[44px]"
          >
            <Sparkles className="w-4 h-4 text-[#FFD54F]" />
            <span>الخدمات</span>
          </a>
          <a
            href={`https://wa.me/${BUSINESS.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => triggerHaptic(10)}
            className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-emerald-500/20 border border-emerald-500/35 text-emerald-300 font-bold text-[11px] py-2 min-h-[44px]"
          >
            <MessageCircle className="w-4 h-4" />
            <span>واتساب</span>
          </a>
          <button
            type="button"
            onClick={() => {
              triggerHaptic(10);
              setSheetOpen(true);
            }}
            className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-white/10 text-white font-bold text-[11px] py-2 min-h-[44px]"
          >
            <LayoutGrid className="w-4 h-4 text-[#60A5FA]" />
            <span>القائمة</span>
          </button>
        </div>
      </div>
    </>
  );
}
