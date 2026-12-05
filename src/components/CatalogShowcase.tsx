import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, MessageCircle, Tag, Check } from 'lucide-react';
import { BUSINESS, CATALOG_ITEMS, type ProductItem } from '../data/business';
import { KineticHeadline } from './MotionPrimitives';

const CATEGORIES = [
  'الكل',
  'تظليل وحماية',
  'إلكترونيات',
  'داخلية ومراتب',
  'عناية وتلميع',
  'إضاءات وصوتيات',
  'إكسسوارات خارجية',
] as const;

export function CatalogShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('الكل');
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);

  const filtered =
    selectedCategory === 'الكل'
      ? CATALOG_ITEMS
      : CATALOG_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="catalog" className="py-16 sm:py-24 px-4 sm:px-6 relative">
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

        {/* Animated Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-7">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className="relative shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-colors"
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
                onClick={() => setActiveProduct(item)}
                className="text-start rounded-3xl glass-panel p-5 border border-white/10 hover:border-[#F5B700]/45 transition-colors flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="rounded-full bg-white/[0.06] border border-white/10 px-2.5 py-0.5 text-[11px] font-bold text-[#FFD54F]">
                      {item.badge}
                    </span>
                    <span className="text-[11px] text-slate-400">{item.tag}</span>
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

      {/* Shared-Element Detail Modal */}
      <AnimatePresence>
        {activeProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProduct(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              layoutId={`product-card-${activeProduct.id}`}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl glass-panel border border-[#F5B700]/35 p-6 shadow-2xl"
            >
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
                  className="h-9 w-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                {activeProduct.description}
              </p>

              <div className="mt-5 space-y-2">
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

              <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={`https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
                    `السلام عليكم، أستفسر عن توفر وسعر: ${activeProduct.name} (${activeProduct.category}) في ${BUSINESS.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F5B700] hover:bg-[#FFD54F] text-[#07080B] font-display font-extrabold text-sm py-3.5 px-5 transition-colors"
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
