import type { Profile } from '@sofreh/core';

export interface PersonalizedTargets {
  basalMetabolicRate: number;
  maintenanceCalories: number;
  restCalories: number;
  workoutCalories: number;
  proteinGrams: number;
  fatGrams: number;
  restCarbohydratesGrams: number;
  workoutCarbohydratesGrams: number;
  restFiberGrams: number;
  workoutFiberGrams: number;
  weeklyLossMinKg: number;
  weeklyLossMaxKg: number;
  weeklyLossTargetPercent: number;
}

const round = (value: number) => Math.round(value);
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function calculatePersonalizedTargets(profile: Pick<Profile,
  'age' | 'sex' | 'currentWeightKg' | 'heightCm' | 'averageSteps' | 'trainingExperience' |
  'targetLossMinPercent' | 'targetLossMaxPercent' | 'activityLevel'
>): PersonalizedTargets {
  const sexOffset = profile.sex === 'male' ? 5 : profile.sex === 'female' ? -161 : -78;
  const basalMetabolicRate = 10 * profile.currentWeightKg + 6.25 * profile.heightCm - 5 * profile.age + sexOffset;
  const stepFactor = profile.averageSteps < 4_000 ? 1.2 : profile.averageSteps < 7_500 ? 1.35 : profile.averageSteps < 11_000 ? 1.5 : 1.65;
  const activityFactor = profile.activityLevel ? {
    sedentary: 1.2, light: 1.35, moderate: 1.5, active: 1.65, veryActive: 1.75,
  }[profile.activityLevel] : stepFactor;
  const experienceBonus = profile.trainingExperience === 'advanced' ? 100 : profile.trainingExperience === 'intermediate' ? 60 : 30;
  const maintenanceCalories = round(basalMetabolicRate * ((stepFactor + activityFactor) / 2) + experienceBonus);
  const weeklyLossTargetPercent = clamp((profile.targetLossMinPercent + profile.targetLossMaxPercent) / 2, 0.25, 0.75);
  const dailyDeficit = profile.currentWeightKg * (weeklyLossTargetPercent / 100) * 7_700 / 7;
  const restCalories = round(Math.max(1_200, maintenanceCalories - dailyDeficit - 75));
  const workoutCalories = round(Math.max(1_300, maintenanceCalories - dailyDeficit + 125));
  const proteinFactor = profile.trainingExperience === 'advanced' ? 2 : profile.trainingExperience === 'intermediate' ? 1.8 : 1.6;
  const proteinGrams = round(profile.currentWeightKg * proteinFactor);
  const fatGrams = round(Math.max(profile.currentWeightKg * 0.7, restCalories * 0.22 / 9));
  const carbohydrates = (calories: number) => round(Math.max(20, (calories - proteinGrams * 4 - fatGrams * 9) / 4));
  const fiber = (calories: number) => round(calories / 1_000 * 14);

  return {
    basalMetabolicRate: round(basalMetabolicRate),
    maintenanceCalories,
    restCalories,
    workoutCalories,
    proteinGrams,
    fatGrams,
    restCarbohydratesGrams: carbohydrates(restCalories),
    workoutCarbohydratesGrams: carbohydrates(workoutCalories),
    restFiberGrams: fiber(restCalories),
    workoutFiberGrams: fiber(workoutCalories),
    weeklyLossMinKg: Number((profile.currentWeightKg * profile.targetLossMinPercent / 100).toFixed(2)),
    weeklyLossMaxKg: Number((profile.currentWeightKg * profile.targetLossMaxPercent / 100).toFixed(2)),
    weeklyLossTargetPercent,
  };
}
