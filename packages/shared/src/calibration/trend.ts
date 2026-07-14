import type { CalibrationEvidence, CalorieRecommendation, WeightLog } from '../schemas/calibration';

export function median(values: number[]): number | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? ((sorted[middle - 1] ?? 0) + (sorted[middle] ?? 0)) / 2
    : (sorted[middle] ?? null);
}

export function ewma(values: number[], alpha = 0.35): number[] {
  if (alpha <= 0 || alpha > 1) throw new RangeError('Alpha must be in (0, 1].');
  return values.reduce<number[]>((acc, value, index) => {
    acc.push(index === 0 ? value : alpha * value + (1 - alpha) * (acc[index - 1] ?? value));
    return acc;
  }, []);
}

export function weeklyMedians(entries: WeightLog[]): Array<{ week: string; medianKg: number }> {
  const groups = new Map<string, number[]>();
  for (const entry of entries) {
    const date = new Date(`${entry.localDate}T12:00:00Z`);
    const day = date.getUTCDay() || 7;
    date.setUTCDate(date.getUTCDate() - day + 1);
    const week = date.toISOString().slice(0, 10);
    groups.set(week, [...(groups.get(week) ?? []), entry.weightKg]);
  }
  return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([week, values]) => ({ week, medianKg: median(values) ?? 0 }));
}

export function weeklyRatePercent(previousKg: number, currentKg: number): number {
  return previousKg > 0 ? ((previousKg - currentKg) / previousKg) * 100 : 0;
}

export function recommendCalories(evidence: CalibrationEvidence): CalorieRecommendation {
  if (evidence.safetyFlagActive) {
    return { action: 'professionalReview', deltaKcal: 0, reasonFa: 'به‌دلیل وجود علامت ایمنی، پیشنهاد خودکار متوقف شده است؛ پیش از تغییر هدف با متخصص واجد صلاحیت مشورت کن.', confidence: 'high', requiresConfirmation: true, blockedByInsufficientEvidence: false };
  }
  const enoughVolume = (evidence.loggedDays >= 14 && evidence.weightEntries >= 6) || evidence.officialCheckIns >= 3;
  const reliable = enoughVolume && evidence.loggingAdherence >= 0.8 && !evidence.hasMissingFoodPattern && evidence.portionConfidence !== 'low';
  if (!reliable) {
    return { action: 'hold', deltaKcal: 0, reasonFa: 'اطلاعات وزن یا ثبت غذا هنوز برای تغییر هدف کافی و قابل‌اعتماد نیست؛ فعلاً هدف را ثابت نگه می‌داریم.', confidence: 'low', requiresConfirmation: true, blockedByInsufficientEvidence: true };
  }
  if (evidence.weeklyRatePercent > 1 && (evidence.performanceDecline || (evidence.hunger ?? 1) >= 4 || (evidence.fatigue ?? 1) >= 4)) {
    return { action: 'increase', deltaKcal: 100, reasonFa: 'کاهش وزن سریع همراه با فشار ریکاوری دیده شده است؛ افزایش ۱۰۰ کالری برای بررسی پیشنهاد می‌شود.', confidence: 'medium', requiresConfirmation: true, blockedByInsufficientEvidence: false };
  }
  if (evidence.weeklyRatePercent > 0.75 && evidence.trendPeriods >= 2) {
    return { action: 'increase', deltaKcal: 100, reasonFa: 'روند کاهش در دو دوره سریع‌تر از محدودهٔ هدف بوده است؛ افزایش ۱۰۰ کالری پیشنهاد می‌شود.', confidence: 'medium', requiresConfirmation: true, blockedByInsufficientEvidence: false };
  }
  if (evidence.weeklyRatePercent < 0.2 && evidence.trendPeriods >= 2 && evidence.loggingAdherence >= 0.85) {
    return { action: 'decrease', deltaKcal: -100, reasonFa: 'با ثبت غذایی قابل‌اعتماد، روند کاهش در چند دوره کند بوده است؛ کاهش ۱۰۰ کالری برای تأیید پیشنهاد می‌شود.', confidence: 'medium', requiresConfirmation: true, blockedByInsufficientEvidence: false };
  }
  return { action: 'hold', deltaKcal: 0, reasonFa: 'روند وزن در محدودهٔ قابل‌قبول است؛ این هفته تغییری در کالری لازم نیست.', confidence: 'high', requiresConfirmation: true, blockedByInsufficientEvidence: false };
}
