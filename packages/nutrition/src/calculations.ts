import type { DayType, Nutrients } from '@sofreh/core';
import { faPublic as fa } from '@sofreh/i18n';

const nutrientKeys = [
  'calories', 'protein', 'carbohydrates', 'fat', 'fiber', 'totalSugar', 'saturatedFat', 'sodium',
] as const;

function round(value: number, decimals = 1): number {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function emptyNutrients(): Nutrients {
  return { calories: 0, protein: 0, carbohydrates: 0, fat: 0, fiber: 0, totalSugar: 0, saturatedFat: 0, sodium: 0 };
}

export function scaleNutrients(nutrients: Nutrients, consumed: number, basis: number): Nutrients {
  if (basis <= 0 || consumed < 0) throw new RangeError('Basis must be positive and consumed amount non-negative.');
  const ratio = consumed / basis;
  const result: Nutrients = emptyNutrients();
  for (const key of nutrientKeys) result[key] = round(nutrients[key] * ratio);
  if (nutrients.addedOrFreeSugar !== undefined) result.addedOrFreeSugar = round(nutrients.addedOrFreeSugar * ratio);
  return result;
}

export function addNutrients(items: Nutrients[]): Nutrients {
  const result = emptyNutrients();
  for (const item of items) {
    for (const key of nutrientKeys) result[key] = round(result[key] + item[key]);
    if (item.addedOrFreeSugar !== undefined) result.addedOrFreeSugar = round((result.addedOrFreeSugar ?? 0) + item.addedOrFreeSugar);
  }
  return result;
}

export const defaultTargets = {
  mainWorkout: { calories: 2600, protein: 170, fat: 75 },
  optionalWorkout: { calories: 2550, protein: 170, fat: 75 },
  rest: { calories: 2400, protein: 170, fat: 75 },
} as const satisfies Record<DayType, { calories: number; protein: number; fat: number }>;

export function selectDailyTarget(dayType: DayType, override?: Partial<{ calories: number; protein: number; fat: number }>) {
  return { ...defaultTargets[dayType], ...override };
}

export function gradeProtein(consumed: number, target = 170): string {
  if (target === 170) {
    if (consumed < 90) return fa.status.veryWeak;
    if (consumed < 120) return fa.status.weak;
    if (consumed < 145) return fa.status.medium;
    if (consumed < 160) return fa.status.good;
    if (consumed <= 180) return fa.status.ideal;
    if (consumed <= 192) return fa.status.excellent;
    return fa.status.overTarget;
  }
  const percentage = target > 0 ? consumed / target : 0;
  if (percentage < 0.53) return fa.status.veryWeak;
  if (percentage < 0.71) return fa.status.weak;
  if (percentage < 0.85) return fa.status.medium;
  if (percentage < 0.94) return fa.status.good;
  if (percentage <= 1.06) return fa.status.ideal;
  if (percentage <= 1.13) return fa.status.excellent;
  return fa.status.overTarget;
}

export function localDateKey(date: Date, timezone: string): string {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: timezone, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(date);
  const value = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${value.year}-${value.month}-${value.day}`;
}
