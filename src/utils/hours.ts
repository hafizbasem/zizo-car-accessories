export interface MakkahStatus {
  isOpen: boolean;
  label: string;
  sublabel: string;
}

/**
 * Computes real-time open/closed status in Makkah (Asia/Riyadh, UTC+3).
 * Schedule:
 * - Sat (6), Sun (0), Mon (1), Tue (2), Wed (3), Thu (4): 08:00 AM - 12:30 AM (next day)
 * - Fri (5): 04:00 PM - 12:30 AM (next day)
 */
export function getMakkahOpenStatus(now: Date = new Date()): MakkahStatus {
  const riyadhParts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Riyadh',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const weekdayStr = riyadhParts.find((p) => p.type === 'weekday')?.value ?? 'Sun';
  const hour = Number(riyadhParts.find((p) => p.type === 'hour')?.value ?? '12');
  const minute = Number(riyadhParts.find((p) => p.type === 'minute')?.value ?? '0');

  const dayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const day = dayMap[weekdayStr] ?? 0;
  const totalMinutes = hour * 60 + minute;

  // Early morning carryover 00:00 - 00:30 belongs to previous day's shift (always ends 00:30)
  if (totalMinutes < 30) {
    return {
      isOpen: true,
      label: 'مفتوح الآن',
      sublabel: 'يغلق ١٢:٣٠ بعد منتصف الليل',
    };
  }

  // Friday opens at 16:00 (960 mins)
  if (day === 5) {
    if (totalMinutes >= 16 * 60) {
      return {
        isOpen: true,
        label: 'مفتوح الآن',
        sublabel: 'يستمر العمل حتى ١٢:٣٠ ص',
      };
    }
    return {
      isOpen: false,
      label: 'مغلق الآن',
      sublabel: 'يفتح اليوم الجمعة الساعة ٤:٠٠ م',
    };
  }

  // Saturday - Thursday opens at 08:00 (480 mins)
  if (totalMinutes >= 8 * 60) {
    return {
      isOpen: true,
      label: 'مفتوح الآن',
      sublabel: 'يستمر العمل حتى ١٢:٣٠ ص',
    };
  }

  return {
    isOpen: false,
    label: 'مغلق الآن',
    sublabel: 'يفتح الساعة ٨:٠٠ صباحاً',
  };
}
