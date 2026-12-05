import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, MapPin, CalendarCheck, Sparkles } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { getMakkahOpenStatus } from '../utils/hours';

const NAV_LINKS = [
  { href: '#studio', label: 'الاستوديو التفاعلي' },
  { href: '#services', label: 'الخدمات' },
  { href: '#compare', label: 'قبل وبعد' },
  { href: '#catalog', label: 'المنتجات' },
  { href: '#booking', label: 'احجز موعدك' },
  { href: '#location', label: 'الموقع' },
];

export function HeaderNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [status, setStatus] = useState(() => getMakkahOpenStatus());

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    const interval = window.setInterval(() => setStatus(getMakkahOpenStatus()), 60000);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <header className="fixed top-2 inset-x-0 z-40 px-3 sm:px-6 pointer-events-none">
      <div
        className={`mx-auto max-w-6xl rounded-2xl transition-all duration-300 pointer-events-auto ${
          scrolled
            ? 'glass-panel py-2.5 px-3.5 sm:px-5 shadow-2xl'
            : 'bg-[#07080B]/60 backdrop-blur-md border border-white/10 py-2.5 px-3.5 sm:px-5'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          {/* Brand Logo */}
          <a href="#top" className="flex items-center gap-2.5 group">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#F5B700] to-[#B45309] text-[#07080B] font-display font-black text-lg shadow-[0_0_20px_rgba(245,183,0,0.35)]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-extrabold text-sm sm:text-base text-white leading-tight">
                {BUSINESS.name}
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <span
                  className={`inline-block h-1.5 w-1.5 rounded-full ${
                    status.isOpen
                      ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]'
                      : 'bg-amber-400'
                  }`}
                />
                <span>{status.label}</span>
                <span className="hidden sm:inline text-slate-500">· {BUSINESS.city}</span>
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 rounded-xl text-sm text-slate-300 hover:text-[#FFD54F] hover:bg-white/5 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <a
              href="#booking"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-[#F5B700] hover:bg-[#FFD54F] text-[#07080B] font-bold text-xs sm:text-sm px-3.5 py-2 transition-colors shadow-[0_0_18px_rgba(245,183,0,0.3)]"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>احجز موعدك</span>
            </a>

            <a
              href={BUSINESS.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="الموقع على خرائط قوقل"
              className="hidden sm:inline-flex items-center justify-center h-9 w-9 rounded-xl border border-white/10 bg-white/5 text-slate-200 hover:border-[#F5B700]/40 hover:text-[#FFD54F] transition-colors"
            >
              <MapPin className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-xl border border-white/10 bg-white/5 text-white hover:border-[#F5B700]/40 transition-colors"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden"
            >
              <div className="pt-3 mt-3 border-t border-white/10 grid grid-cols-2 gap-2">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl bg-white/[0.04] hover:bg-[#F5B700]/15 border border-white/5 px-3 py-2.5 text-sm font-medium text-slate-200 hover:text-[#FFD54F] transition-colors text-center"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <div className="mt-2.5 flex items-center justify-between text-xs text-slate-400 px-1 pb-1">
                <span>{status.sublabel}</span>
                <a
                  href={BUSINESS.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FFD54F] font-semibold underline underline-offset-4"
                >
                  افتح الخريطة
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
