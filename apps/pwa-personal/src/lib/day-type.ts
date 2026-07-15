import type { DayType } from '@sofreh/core';
import { fa } from '@sofreh/i18n';

const mainDays = new Set([0, 2, 4, 5]);

export function scheduledDayType(date = new Date()): DayType {
  return mainDays.has(date.getDay()) ? 'mainWorkout' : 'optionalWorkout';
}

export const dayTypeLabels: Record<DayType, string> = {
  ...fa.dayType,
};
