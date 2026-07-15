import { fa } from '@sofreh/i18n';

export const personalProfileDefaults = {
  name: fa.personalProfile.name,
  age: 22,
  sex: 'male',
  currentWeightKg: 96,
  heightCm: 194,
  averageSteps: 5_000,
  sleepHours: 7,
  workoutTime: fa.personalProfile.workoutSchedule,
  trainingExperience: 'intermediate',
  targetLossMinPercent: 0.35,
  targetLossMaxPercent: 0.65,
  weeklyWeighInDay: 5,
  ownsFoodScale: false,
  budgetLevel: 'student',
  mostlyFamilyMeals: true,
} as const;
