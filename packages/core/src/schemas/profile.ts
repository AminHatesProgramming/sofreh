import { z } from 'zod';
import { idSchema, isoDateTimeSchema, timestampedSchema } from './common';

export const dayTypeSchema = z.enum(['mainWorkout', 'optionalWorkout', 'rest']);

export const safetyFlagsSchema = z.object({
  kidneyDisease: z.boolean(),
  diabetes: z.boolean(),
  eatingDisorderHistory: z.boolean(),
  pregnancy: z.boolean().default(false),
  physicianDiet: z.boolean().default(false),
  unexplainedRapidLoss: z.boolean().default(false),
  severeSymptoms: z.boolean().default(false),
});

export const profileSchema = timestampedSchema.extend({
  name: z.string().max(80).default(''),
  age: z.number().int().min(16).max(100),
  sex: z.enum(['male', 'female', 'other', 'preferNotToSay']),
  currentWeightKg: z.number().min(30).max(350),
  heightCm: z.number().min(120).max(240),
  averageSteps: z.number().int().min(0).max(100_000),
  activityLevel: z.enum(['sedentary', 'light', 'moderate', 'active', 'veryActive']).optional(),
  sleepHours: z.number().min(0).max(24),
  workoutTime: z.string().max(80),
  workoutDurationMinutes: z.number().int().min(10).max(300).optional(),
  trainingExperience: z.enum(['beginner', 'intermediate', 'advanced']),
  trainingDaysPerWeek: z.number().int().min(0).max(7).optional(),
  trainingWeekdays: z.array(z.number().int().min(0).max(6)).max(7).optional(),
  workoutType: z.string().max(120).optional(),
  goal: z.enum(['fatLoss', 'maintain', 'muscleGain']).optional(),
  targetLossMinPercent: z.number().min(0.25).max(0.75),
  targetLossMaxPercent: z.number().min(0.25).max(0.75),
  allergies: z.array(z.string().max(100)),
  dislikedFoods: z.array(z.string().max(100)),
  dietaryRestrictions: z.array(z.string().max(100)),
  medicalConditions: z.array(z.string().max(120)),
  medications: z.array(z.string().max(120)),
  safetyFlags: safetyFlagsSchema,
  waistCm: z.number().positive().max(300).optional(),
  bodyFatPercent: z.number().min(2).max(70).optional(),
  averageCalories: z.number().min(500).max(10_000).optional(),
  targetWeightKg: z.number().min(30).max(350).optional(),
  progressPhotoDataUrl: z.string().max(4_000_000).optional(),
  exactPlan: z.string().max(4_000).optional(),
  weeklyWeighInDay: z.number().int().min(0).max(6),
  ownsFoodScale: z.boolean(),
  budgetLevel: z.enum(['student', 'limited', 'moderate', 'flexible']),
  pantryFoods: z.array(z.string().max(100)),
  mostlyFamilyMeals: z.boolean(),
  canCook: z.boolean().optional(),
  timezone: z.string().min(1).max(80).default('Asia/Tehran'),
  digitPreference: z.enum(['persian', 'latin']).default('persian'),
  privacyAcceptedAt: isoDateTimeSchema.optional(),
  onboardingCompletedAt: isoDateTimeSchema,
});

export const dailyTargetSchema = timestampedSchema.extend({
  profileId: idSchema,
  dayType: dayTypeSchema,
  calories: z.number().int().min(1_200).max(6_000),
  protein: z.number().min(40).max(400),
  fat: z.number().min(20).max(250),
  carbohydrates: z.number().min(20).max(1_000).optional(),
  fiber: z.number().min(10).max(100).optional(),
  activeFrom: z.string().date(),
  reasonFa: z.string().max(500),
  confirmedByUser: z.literal(true),
});

export type Profile = z.infer<typeof profileSchema>;
export type DailyTarget = z.infer<typeof dailyTargetSchema>;
export type DayType = z.infer<typeof dayTypeSchema>;
