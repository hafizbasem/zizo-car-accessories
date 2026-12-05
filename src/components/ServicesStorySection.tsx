import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Sun,
  Video,
  Armchair,
  Sparkles,
  Lightbulb,
  Disc,
  Droplets,
  CheckCircle2,
  Clock,
  ShieldCheck,
  ArrowUpLeft,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/business';
import { KineticHeadline } from './MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

const ICONS: Record<ServiceItem['iconKey'], typeof Sun> = {
  tint: Sun,
  dashcam: Video,
  seats: Armchair,
  care: Sparkles,
  led: Lightbulb,
  exterior: Disc,
  oil: Droplets,
};

const ACCENTS: Record<ServiceItem['accent'], { ring: string; badge: string; icon: string }> = {
  amber: {
    ring: 'border-[#F5B700]/30 hover:border-[#F5B700]/60',
    badge: 'bg-[#F5B700]/15 text-[#FFD54F] border-[#F5B700]/30',
    icon: 'bg-[#F5B700]/15 text-[#FFD54F]',
  },
  cobalt: {
    ring: 'border-[#2563EB]/30 hover:border-[#60A5FA]/60',
    badge: 'bg-[#2563EB]/15 text-[#93C5FD] border-[#2563EB]/30',
    icon: 'bg-[#2563EB]/15 text-[#60A5FA]',
  },
  emerald: {
    ring: 'border-emerald-500/30 hover:border-emerald-400/60',
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    icon: 'bg-emerald-500/15 text-emerald-400',
  },
};

export function ServicesStorySection({
  onSelectService,
}: {
  onSelectService: (serviceTitle: string) => void;
}) {
  const containerRef = useRef<HTMLElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAllMobile, setShowAllMobile] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.service-story-card');
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0.55, y: 24, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.55,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 86%',
              end: 'top 50%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const jumpToMobileCard = (idx: number) => {
    const clamped = Math.max(0, Math.min(SERVICES.length - 1, idx));
    setActiveIndex(clamped);
    const track = mobileTrackRef.current;
    if (!track) return;
    const child = track.children[clamped] as HTMLElement | undefined;
    if (child) {
      child.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  const handleMobileScroll = () => {
    const track = mobileTrackRef.current;
    if (!track) return;
    const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
    let closestIdx = 0;
    let minDiff = Infinity;
    Array.from(track.children).forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      const elCenter = rect.left + rect.width / 2;
      const diff = Math.abs(elCenter - trackCenter);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  };

  const renderCard = (service: ServiceItem, idx: number, isMobileDeck = false) => {
    const Icon = ICONS[service.iconKey];
    const accent = ACCENTS[service.accent];
    const active = isMobileDeck && activeIndex === idx;

    return (
      <motion.article
        key={service.id}
        whileTap={{ scale: 0.985 }}
        className={`${
          isMobileDeck
            ? 'snap-center shrink-0 w-[86%] sm:w-[75%]'
            : `service-story-card ${idx === 0 ? 'md:col-span-2 lg:col-span-1' : ''}`
        } rounded-3xl glass-panel p-5 sm:p-6 border transition-all flex flex-col justify-between ${
          accent.ring
        } ${active ? 'ring-1 ring-[#F5B700]/45' : ''}`}
      >
        <div>
          <div className="flex items-start justify-between gap-3 mb-3.5">
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-bold ${accent.badge}`}
            >
              {service.badge}
            </span>
            <div
              className={`h-11 w-11 rounded-2xl flex items-center justify-center shrink-0 ${accent.icon}`}
            >
              <Icon className="w-5 h-5" />
            </div>
          </div>

          <h3 className="font-display text-lg sm:text-xl font-extrabold text-white">
            {service.title}
          </h3>
          <p className="mt-1 text-xs sm:text-sm font-medium text-[#FFD54F]/90">
            {service.subtitle}
          </p>
          <p className="mt-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
            {service.description}
          </p>

          <ul className="mt-3.5 space-y-2 border-t border-white/10 pt-3">
            {service.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-[#F5B700] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between gap-2">
          <div className="flex flex-col gap-1 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#60A5FA]" />
              <span>{service.duration}</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>{service.warranty}</span>
            </span>
          </div>

          <a
            href="#booking"
            onClick={() => onSelectService(service.title)}
            className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-[#F5B700] text-white hover:text-[#07080B] font-bold text-xs px-3.5 py-2.5 transition-colors min-h-[44px]"
          >
            <span>اطلب الخدمة</span>
            <ArrowUpLeft className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      </motion.article>
    );
  };

  return (
    <section
      id="services"
      ref={containerRef}
      className="scroll-mt-24 relative py-12 sm:py-22 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.04] border border-white/10 px-3.5 py-1 text-xs font-bold text-[#FFD54F] mb-3">
            <span>٧ أقسام متخصصة تحت سقف واحد</span>
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-black text-white leading-snug">
            <KineticHeadline text="خدمات متكاملة من التظليل إلى العناية والتركيب" />
          </h2>
          <p className="mt-2.5 text-xs sm:text-base text-slate-400">
            اسحب البطاقات يميناً ويساراً أو اختر القسم مباشرة لإضافته إلى موعدك.
          </p>
        </div>

        {/* Mobile Interactive Stories Deck (< md) */}
        <div className="md:hidden">
          {/* Mobile Quick-Jump Pills + View Toggle */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-300">
              <span className="text-[#FFD54F]">{activeIndex + 1}</span>
              <span className="text-slate-500">/</span>
              <span>{SERVICES.length}</span>
              <span className="text-slate-400 font-normal ms-1">اسحب للتصفح</span>
            </div>

            <button
              type="button"
              onClick={() => setShowAllMobile((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] border border-white/10 px-3 py-1.5 text-[11px] font-bold text-slate-200 min-h-[32px]"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[#F5B700]" />
              <span>{showAllMobile ? 'عرض السحب الأفقي' : 'عرض جميع الخدمات'}</span>
            </button>
          </div>

          {/* Mobile Pills with Left-Edge Scroll Fade Mask */}
          {!showAllMobile && (
            <div className="relative mb-2">
              <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#07080B] to-transparent z-10" />
              <div className="flex items-center gap-2 overflow-x-auto pb-3 pl-8 no-scrollbar">
                {SERVICES.map((srv, idx) => {
                  const selected = activeIndex === idx;
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => jumpToMobileCard(idx)}
                      className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-bold border transition-all min-h-[40px] ${
                        selected
                          ? 'bg-[#F5B700] text-[#07080B] border-[#F5B700] shadow-[0_0_15px_rgba(245,183,0,0.4)]'
                          : 'bg-white/[0.04] text-slate-300 border-white/10'
                      }`}
                    >
                      {srv.title}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {showAllMobile ? (
            <div className="grid grid-cols-1 gap-4">
              {SERVICES.map((service, idx) => renderCard(service, idx, false))}
            </div>
          ) : (
            <>
              <div
                ref={mobileTrackRef}
                onScroll={handleMobileScroll}
                className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory pb-3 no-scrollbar -mx-4 px-4"
              >
                {SERVICES.map((service, idx) => renderCard(service, idx, true))}
              </div>

              {/* Mobile Carousel Dots & 44px Arrows */}
              <div className="mt-2 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => jumpToMobileCard(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="الخدمة السابقة"
                  className="h-11 w-11 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white disabled:opacity-30 shrink-0"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-0.5">
                  {SERVICES.map((srv, idx) => (
                    <button
                      key={srv.id}
                      type="button"
                      aria-label={srv.title}
                      onClick={() => jumpToMobileCard(idx)}
                      className="p-1.5 flex items-center justify-center min-h-[36px]"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all ${
                          activeIndex === idx ? 'w-6 bg-[#F5B700]' : 'w-2 bg-white/25'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => jumpToMobileCard(activeIndex + 1)}
                  disabled={activeIndex === SERVICES.length - 1}
                  aria-label="الخدمة التالية"
                  className="h-11 w-11 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white disabled:opacity-30 shrink-0"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              </div>
            </>
          )}
        </div>

        {/* Tablet & Desktop Bento Grid (>= md) */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, idx) => renderCard(service, idx, false))}
        </div>
      </div>
    </section>
  );
}
