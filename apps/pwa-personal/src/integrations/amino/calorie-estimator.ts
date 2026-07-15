export { estimateNetExerciseCalories } from '@sofreh/workout/amino';

export const resistanceMetConfigV1 = {
  version: 1,
  generalHypertrophy: { low: 3.5, central: 4.25, high: 5 },
  vigorousBodybuilding: { low: 5, central: 5.5, high: 6 },
  squatDeadliftFocused: { low: 4.5, central: 5, high: 5.5 },
} as const;
