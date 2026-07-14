import type { DayType } from '@sofreh/shared';

const mainDays = new Set([0, 2, 4, 5]);

export function scheduledDayType(date = new Date()): DayType {
  return mainDays.has(date.getDay()) ? 'mainWorkout' : 'rest';
}

export const dayTypeLabels: Record<DayType, string> = {
  mainWorkout: 'تمرین اصلی',
  optionalWorkout: 'تمرین اختیاری',
  rest: 'استراحت',
};
