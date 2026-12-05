import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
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
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.service-story-card');
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0.45, y: 28, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              end: 'top 45%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={containerRef} className="relative py-16 sm:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.04] border border-white/10 px-3.5 py-1 text-xs font-bold text-[#FFD54F] mb-3">
            <span>٧ أقسام متخصصة تحت سقف واحد</span>
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-black text-white leading-snug">
            <KineticHeadline text="خدمات متكاملة من التظليل إلى العناية والتركيب" />
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            اختر أي خدمة لاستعراض خطوات التركيب والضمان، أو أضفها مباشرة إلى طلب الموعد السريع.
          </p>
        </div>

        {/* Mobile Quick-Jump Pills */}
        <div className="flex lg:hidden items-center gap-2 overflow-x-auto pb-3 mb-4 no-scrollbar">
          {SERVICES.map((srv) => {
            const selected = activeId === srv.id;
            return (
              <button
                key={srv.id}
                type="button"
                onClick={() => setActiveId(srv.id)}
                className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-bold border transition-all ${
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

        {/* Services Grid / Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {SERVICES.map((service, idx) => {
            const Icon = ICONS[service.iconKey];
            const accent = ACCENTS[service.accent];
            const isExpanded = activeId === service.id;

            return (
              <motion.article
                key={service.id}
                onClick={() => setActiveId(service.id)}
                whileTap={{ scale: 0.985 }}
                className={`service-story-card cursor-pointer rounded-3xl glass-panel p-5 sm:p-6 border transition-all flex flex-col justify-between ${
                  accent.ring
                } ${idx === 0 ? 'md:col-span-2 lg:col-span-1' : ''} ${
                  isExpanded ? 'ring-1 ring-[#F5B700]/40 bg-white/[0.04]' : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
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
                  <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Animated Highlights List */}
                  <AnimatePresence initial={false}>
                    <motion.ul
                      initial={{ opacity: 0.85 }}
                      animate={{ opacity: 1 }}
                      className="mt-4 space-y-2 border-t border-white/10 pt-3.5"
                    >
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-[#F5B700] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </motion.ul>
                  </AnimatePresence>
                </div>

                {/* Card Footer Meta & Quick Book Trigger */}
                <div className="mt-5 pt-3.5 border-t border-white/10 flex items-center justify-between gap-2">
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
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectService(service.title);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-[#F5B700] text-white hover:text-[#07080B] font-bold text-xs px-3.5 py-2.5 transition-colors"
                  >
                    <span>اطلب الخدمة</span>
                    <ArrowUpLeft className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
