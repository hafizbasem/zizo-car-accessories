import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, MessageCircle, Tag, Check } from 'lucide-react';
import { BUSINESS, CATALOG_ITEMS, type ProductItem } from '../data/business';
import { KineticHeadline } from './MotionPrimitives';
import { triggerHaptic } from '../utils/haptics';

const CATEGORIES = [
  'الكل',
  'تظليل وحماية',
  'إلكترونيات',
  'داخلية ومراتب',
  'عناية وتلميع',
  'إضاءات وصوتيات',
  'إكسسوارات خارجية',
] as const;

function ProductArtwork({ id }: { id: string }) {
  switch (id) {
    case 'tint-ceramic':
      return (
        <svg viewBox="0 0 120 68" className="w-full h-16">
          <rect x="14" y="18" width="20" height="36" rx="6" fill="#1E293B" stroke="#F5B700" strokeWidth="1.5" />
          <ellipse cx="24" cy="18" rx="10" ry="4" fill="#334155" stroke="#F5B700" strokeWidth="1.2" />
          <path d="M 34 20 L 98 14 L 98 48 L 34 54 Z" fill="#0B1324" fillOpacity="0.92" stroke="#60A5FA" strokeWidth="1.2" />
          <line x1="48" y1="24" x2="72" y2="46" stroke="rgba(255,255,255,0.22)" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'dashcam-dual':
      return (
        <svg viewBox="0 0 120 68" className="w-full h-16">
          <rect x="26" y="18" width="68" height="34" rx="10" fill="#111827" stroke="#60A5FA" strokeWidth="1.6" />
          <circle cx="60" cy="35" r="11" fill="#020617" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="60" cy="35" r="4.5" fill="#38BDF8" />
          <circle cx="82" cy="25" r="2.5" fill="#EF4444" />
        </svg>
      );
    case 'quilted-seats':
      return (
        <svg viewBox="0 0 120 68" className="w-full h-16">
          <rect x="36" y="10" width="48" height="48" rx="12" fill="#7F1D1D" stroke="#F5B700" strokeWidth="1.5" />
          <rect x="46" y="4" width="28" height="10" rx="5" fill="#991B1B" stroke="#F5B700" strokeWidth="1.2" />
          <path d="M 46 22 L 74 44 M 74 22 L 46 44" stroke="rgba(245,183,0,0.45)" strokeWidth="1.5" />
        </svg>
      );
    case 'interior-trim':
      return (
        <svg viewBox="0 0 120 68" className="w-full h-16">
          <rect x="20" y="16" width="80" height="36" rx="8" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.5" />
          {[28, 36, 44, 52].map((y) => (
            <line key={y} x1="28" y1={y} x2="92" y2={y} stroke="#475569" strokeWidth="2" />
          ))}
          <rect x="56" y="20" width="8" height="28" rx="3" fill="#F5B700" />
        </svg>
      );
    case 'wax-kit':
      return (
        <svg viewBox="0 0 120 68" className="w-full h-16">
          <rect x="28" y="20" width="22" height="38" rx="5" fill="#F5B700" />
          <rect x="34" y="12" width="10" height="8" rx="2" fill="#E2E8F0" />
          <rect x="56" y="24" width="22" height="34" rx="5" fill="#2563EB" />
          <rect x="62" y="16" width="10" height="8" rx="2" fill="#E2E8F0" />
          <rect x="82" y="28" width="16" height="30" rx="4" fill="#EF4444" />
        </svg>
      );
    case 'led-upgrade':
      return (
        <svg viewBox="0 0 120 68" className="w-full h-16">
          <circle cx="60" cy="34" r="22" fill="rgba(96,165,250,0.22)" />
          <rect x="50" y="14" width="20" height="26" rx="6" fill="#E0F2FE" stroke="#3B82F6" strokeWidth="1.5" />
          <rect x="54" y="40" width="12" height="16" rx="3" fill="#64748B" />
        </svg>
      );
    case 'hubcaps-wipers':
      return (
        <svg viewBox="0 0 120 68" className="w-full h-16">
          <circle cx="48" cy="34" r="22" fill="#0F172A" stroke="#CBD5E1" strokeWidth="2.5" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <line
              key={deg}
              x1="48"
              y1="34"
              x2="48"
              y2="16"
              stroke="#E2E8F0"
              strokeWidth="2.2"
              transform={`rotate(${deg} 48 34)`}
            />
          ))}
          <circle cx="48" cy="34" r="5" fill="#F5B700" />
          <path d="M 76 50 L 98 16" stroke="#F5B700" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 68" className="w-full h-16">
          <path d="M 24 46 Q 60 16 96 46" fill="none" stroke="#34D399" strokeWidth="5" strokeLinecap="round" />
          <path d="M 34 52 Q 60 28 86 52" fill="none" stroke="#F5B700" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
}

export function CatalogShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('الكل');
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);

  const filtered =
    selectedCategory === 'الكل'
      ? CATALOG_ITEMS
      : CATALOG_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="catalog" className="scroll-mt-24 py-14 sm:py-24 px-4 sm:px-6 relative">
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#F5B700]/10 border border-[#F5B700]/30 px-3.5 py-1 text-xs font-bold text-[#FFD54F] mb-3">
            <Tag className="w-3.5 h-3.5" />
            <span>متوفر في متجر زيزو بمكة</span>
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-black text-white">
            <KineticHeadline text="كتالوج المنتجات والإكسسوارات المختارة" />
          </h2>
          <p className="mt-3 text-sm text-slate-400">
            اضغط على أي منتج لعرض المواصفات وطلب التسعير الفوري عبر واتساب.
          </p>
        </div>

        {/* Animated Category Filter Tabs with Scroll Edge Affordance */}
        <div className="relative mb-6">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#07080B] to-transparent z-10 sm:hidden" />
          <div className="flex items-center gap-2 overflow-x-auto pb-3 pl-8 sm:pl-0 no-scrollbar">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    triggerHaptic(8);
                    setSelectedCategory(cat);
                  }}
                  className="relative shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-colors min-h-[44px]"
                >
                  {active && (
                    <motion.span
                      layoutId="catalogTabPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#F5B700] shadow-[0_0_20px_rgba(245,183,0,0.45)]"
                    />
                  )}
                  <span className={`relative z-10 ${active ? 'text-[#07080B]' : 'text-slate-300'}`}>
                    {cat}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.button
                key={item.id}
                layoutId={`product-card-${item.id}`}
                type="button"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  triggerHaptic(10);
                  setActiveProduct(item);
                }}
                className="text-start rounded-3xl glass-panel p-5 border border-white/10 hover:border-[#F5B700]/45 transition-colors flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="rounded-full bg-white/[0.06] border border-white/10 px-2.5 py-0.5 text-[11px] font-bold text-[#FFD54F]">
                      {item.badge}
                    </span>
                    <span className="text-[11px] text-slate-400">{item.tag}</span>
                  </div>

                  {/* Custom SVG Product Art */}
                  <div className="mb-3 rounded-2xl bg-[#07080B]/70 border border-white/5 py-2.5 px-3">
                    <ProductArtwork id={item.id} />
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-extrabold text-white group-hover:text-[#FFD54F] transition-colors">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold text-[#FFD54F]">
                  <span>عرض التفاصيل</span>
                  <span>←</span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Swipe-to-Dismiss Mobile Bottom Sheet / Desktop Luxury Modal */}
      <AnimatePresence>
        {activeProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProduct(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6"
          >
            <motion.div
              layoutId={`product-card-${activeProduct.id}`}
              drag="y"
              dragConstraints={{ top: 0, bottom: 220 }}
              dragElastic={{ top: 0, bottom: 0.4 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 90) setActiveProduct(null);
              }}
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl glass-panel border-t sm:border border-[#F5B700]/35 p-6 shadow-2xl"
            >
              {/* Mobile Swipe Handle */}
              <div className="sm:hidden mx-auto w-12 h-1.5 rounded-full bg-white/25 mb-4" />

              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block rounded-full bg-[#F5B700]/15 text-[#FFD54F] px-3 py-0.5 text-xs font-bold mb-2">
                    {activeProduct.category}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-black text-white">
                    {activeProduct.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProduct(null)}
                  aria-label="إغلاق النافذة"
                  className="h-11 w-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 rounded-2xl bg-[#07080B]/75 border border-white/10 py-3 px-4">
                <ProductArtwork id={activeProduct.id} />
              </div>

              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                {activeProduct.description}
              </p>

              <div className="mt-4 space-y-2">
                {activeProduct.specs.map((spec) => (
                  <div
                    key={spec}
                    className="flex items-center gap-2.5 rounded-xl bg-white/[0.04] border border-white/5 px-3.5 py-2.5 text-xs sm:text-sm text-slate-200"
                  >
                    <Check className="w-4 h-4 text-[#F5B700] shrink-0" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5">
                <a
                  href={`https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
                    `السلام عليكم، أستفسر عن توفر وسعر: ${activeProduct.name} (${activeProduct.category}) في ${BUSINESS.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F5B700] hover:bg-[#FFD54F] text-[#07080B] font-display font-extrabold text-sm py-3.5 px-5 transition-colors min-h-[48px]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>اطلب عرض سعر فوري عبر واتساب</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
