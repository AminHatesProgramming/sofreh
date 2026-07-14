import type { AminoWorkout, DayType } from '@sofreh/shared';
import { localDateKey } from '@sofreh/shared';

function asDate(value: string | number | undefined): Date | null {
  if (value === undefined) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function findTodayWorkout(workouts: AminoWorkout[], timezone: string, now = new Date()): AminoWorkout | null {
  const today = localDateKey(now, timezone);
  return workouts.find((workout) => {
    const start = asDate(workout.startedAt);
    return start ? localDateKey(start, timezone) === today && (workout.completion ?? 0) > 0 : false;
  }) ?? null;
}

export function classifyWorkout(workout: AminoWorkout | null): DayType | null {
  if (!workout) return null;
  const title = workout.workoutTitle ?? '';
  return /اختیاری|optional/i.test(title) ? 'optionalWorkout' : 'mainWorkout';
}
