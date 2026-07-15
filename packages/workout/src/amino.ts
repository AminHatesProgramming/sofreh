export * from './schema';

export function estimateNetExerciseCalories(input: {
  weightKg: number;
  durationMinutes: number;
  metLow: number;
  metCentral: number;
  metHigh: number;
}): { lower: number; central: number; upper: number } {
  const estimate = (met: number) => Math.round(Math.max(0, met - 1) * input.weightKg * input.durationMinutes / 60);
  return { lower: estimate(input.metLow), central: estimate(input.metCentral), upper: estimate(input.metHigh) };
}
