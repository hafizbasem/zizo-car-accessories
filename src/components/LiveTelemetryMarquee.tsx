import { Shield, CreditCard, Car, Clock, Sparkles, MapPin } from 'lucide-react';

const BADGES = [
  { icon: CreditCard, text: 'دفع إلكتروني مدى (mada) و Apple Pay' },
  { icon: Clock, text: 'السبت – الخميس: ٨ ص – ١٢:٣٠ ص' },
  { icon: Car, text: 'موقف سيارات خاص ومريح بالموقع' },
  { icon: Shield, text: 'فحص وتشغيل كامل قبل التسليم' },
  { icon: Sparkles, text: 'منتجات عناية 777Wax و Dasty و WD-40' },
  { icon: MapPin, text: 'مكة المكرمة · شارع معالي إبراهيم العنقري' },
];

export function LiveTelemetryMarquee() {
  const repeated = [...BADGES, ...BADGES];

  return (
    <div className="relative border-y border-white/10 bg-[#0B0E15]/90 py-3.5 overflow-hidden select-none">
      {/* Edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#07080B] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#07080B] to-transparent z-10" />

      <div className="animate-marquee-rtl flex items-center gap-6">
        {repeated.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={`${item.text}-${idx}`}
              className="inline-flex items-center gap-2 rounded-full bg-white/[0.04] border border-white/10 px-4 py-1.5 text-xs sm:text-sm text-slate-200 whitespace-nowrap"
            >
              <Icon className="w-3.5 h-3.5 text-[#F5B700] shrink-0" />
              <span>{item.text}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
