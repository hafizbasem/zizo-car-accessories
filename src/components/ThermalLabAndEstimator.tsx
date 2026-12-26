import { useMemo, useState } from 'react';
import { Calculator, Clock, Flame, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { BUSINESS } from '../data/business';

type VehicleClass = 'sedan' | 'suv' | 'luxury';
type TintGrade = 'ceramic30' | 'ceramic50' | 'nano70';

interface AddonItem {
  id: string;
  label: string;
  minutes: number;
  baseSar: number;
}

const VEHICLE_MULT: Record<VehicleClass, { label: string; mult: number }> = {
  sedan: { label: 'سيدان / كوبيه', mult: 1.0 },
  suv: { label: 'دفع رباعي / SUV', mult: 1.25 },
  luxury: { label: 'فارهة / VIP', mult: 1.4 },
};

const TINT_GRADES: Record<
  TintGrade,
  { label: string; irReject: number; uvReject: number; cabinDropC: number; baseSar: number }
> = {
  ceramic30: {
    label: 'سيراميك ٣٠٪ (وضوح ليلي عالٍ)',
    irReject: 68,
    uvReject: 99,
    cabinDropC: 8,
    baseSar: 550,
  },
  ceramic50: {
    label: 'سيراميك ٥٠٪ (متوازن لأجواء مكة)',
    irReject: 82,
    uvReject: 99.5,
    cabinDropC: 12,
    baseSar: 750,
  },
  nano70: {
    label: 'نانو سيراميك برو ٧٠٪ (أقصى عزل)',
    irReject: 94,
    uvReject: 99.9,
    cabinDropC: 16,
    baseSar: 980,
  },
};

const ADDONS: readonly AddonItem[] = [
  { id: 'dashcam', label: 'تركيب داش كام أمامي + خلفي مخفي', minutes: 45, baseSar: 320 },
  { id: 'seats', label: 'تلبيسات مراتب فاخرة + مخدات رقبة', minutes: 40, baseSar: 420 },
  { id: 'led', label: 'ترقية إضاءات LED داخلية وخارجية', minutes: 30, baseSar: 240 },
  { id: 'detailing', label: 'تلميع وعناية شاملة للمقصورة', minutes: 60, baseSar: 290 },
];

export function ThermalLabAndEstimator() {
  const [vehicle, setVehicle] = useState<VehicleClass>('sedan');
  const [tint, setTint] = useState<TintGrade>('ceramic50');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['dashcam']);
  const [ambientC, setAmbientC] = useState<number>(48);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const summary = useMemo(() => {
    const v = VEHICLE_MULT[vehicle];
    const t = TINT_GRADES[tint];
    const addonObjs = ADDONS.filter((a) => selectedAddons.includes(a.id));
    const addonsSar = addonObjs.reduce((acc, item) => acc + item.baseSar, 0);
    const totalSar = Math.round(t.baseSar * v.mult + addonsSar);
    const totalMins = 55 + addonObjs.reduce((acc, item) => acc + item.minutes, 0);
    const cabinTemp = Math.max(22, ambientC - t.cabinDropC);
    return { v, t, addonObjs, totalSar, totalMins, cabinTemp };
  }, [vehicle, tint, selectedAddons, ambientC]);

  const waMessage = encodeURIComponent(
    `مرحباً ${BUSINESS.name}، أرغب في حجز باقة تجهيز:\n` +
      `• الفئة: ${summary.v.label}\n` +
      `• العازل: ${summary.t.label}\n` +
      `• الإضافات: ${summary.addonObjs.map((a) => a.label).join(' + ') || 'بدون إضافات'}\n` +
      `• التقدير المبدئي: ${summary.totalSar} ر.س (~${summary.totalMins} دقيقة)`
  );

  return (
    <section id="thermal-estimator" className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-3xl border border-amber-500/25 bg-[#0D1017]/90 p-6 sm:p-10 shadow-2xl backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 px-3.5 py-1 text-xs font-bold text-amber-300">
              <Calculator className="h-3.5 w-3.5" /> مختبر العزل الحراري وحاسبة الباقات الذكية
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-white">
              صمّم باقة سيارتك واحسب فرق الحرارة في شمس مكة
            </h2>
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm">
            <Flame className="h-4 w-4 text-amber-400" />
            <span className="text-slate-300">حرارة الجو:</span>
            <strong className="text-amber-300">{ambientC}°C</strong>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div>
              <div className="mb-2.5 text-sm font-bold text-slate-200">١. اختر فئة السيارة</div>
              <div className="grid grid-cols-3 gap-2.5">
                {(Object.keys(VEHICLE_MULT) as VehicleClass[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setVehicle(key)}
                    className={`rounded-xl border px-3 py-3 text-xs sm:text-sm font-bold transition ${
                      vehicle === key
                        ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25'
                    }`}
                  >
                    {VEHICLE_MULT[key].label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2.5 text-sm font-bold text-slate-200">٢. درجة العازل الحراري (IR / UV)</div>
              <div className="grid gap-2.5 sm:grid-cols-3">
                {(Object.keys(TINT_GRADES) as TintGrade[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTint(key)}
                    className={`rounded-xl border p-3 text-right transition ${
                      tint === key
                        ? 'border-amber-400 bg-amber-500/15 text-white'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25'
                    }`}
                  >
                    <div className="text-xs font-extrabold">{TINT_GRADES[key].label}</div>
                    <div className="mt-1 text-[11px] text-amber-300">
                      عزل IR: {TINT_GRADES[key].irReject}% · UV: {TINT_GRADES[key].uvReject}%
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
                <span>محاكاة حرارة الجو الخارجية</span>
                <span>{ambientC}°C</span>
              </div>
              <input
                type="range"
                min={34}
                max={54}
                value={ambientC}
                onChange={(e) => setAmbientC(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>

            <div>
              <div className="mb-2.5 text-sm font-bold text-slate-200">٣. أضف خدمات مكملة للباقة</div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {ADDONS.map((addon) => {
                  const active = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-3 text-right text-xs font-bold transition ${
                        active
                          ? 'border-emerald-400/70 bg-emerald-500/15 text-emerald-100'
                          : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25'
                      }`}
                    >
                      <span>{addon.label}</span>
                      <span className="shrink-0 text-amber-300">+{addon.baseSar} ر.س</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-black/50 p-6 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-300">ملخص الأداء والتكلفة</span>
                <Sparkles className="h-4 w-4 text-amber-400" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <div className="text-[11px] text-slate-400">الحرارة داخل المقصورة</div>
                  <div className="mt-1 text-2xl font-black text-emerald-400">{summary.cabinTemp}°C</div>
                  <div className="text-[11px] text-emerald-300">انخفاض -{summary.t.cabinDropC}°C</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <div className="text-[11px] text-slate-400">رفض الأشعة تحت الحمراء</div>
                  <div className="mt-1 text-2xl font-black text-amber-300">{summary.t.irReject}%</div>
                  <div className="text-[11px] text-slate-400">UV {summary.t.uvReject}%</div>
                </div>
              </div>

              <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
                <div className="text-xs text-amber-200">التقدير المبدئي للباقة المختارة</div>
                <div className="mt-1 text-3xl font-black text-white">
                  {summary.totalSar.toLocaleString('en-US')} <span className="text-base font-bold text-amber-300">ر.س</span>
                </div>
                <div className="mt-2 flex items-center gap-4 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-amber-400" /> ~{summary.totalMins} دقيقة
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> فحص وضمان التركيب
                  </span>
                </div>
              </div>
            </div>

            <a
              href={`https://wa.me/${BUSINESS.whatsappNumber}?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-amber-500 to-orange-500 px-5 py-3.5 text-sm font-black text-slate-950 shadow-lg transition hover:brightness-110"
            >
              <MessageCircle className="h-4 w-4" /> إرسال الباقة وحجز موعد عبر واتساب
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
