import { z } from 'zod';
import { confidenceSchema, localDateKeySchema, timestampedSchema } from '@sofreh/core';

export const weightLogSchema = timestampedSchema.extend({
  localDate: localDateKeySchema,
  weightKg: z.number().min(30).max(350),
  waistCm: z.number().positive().max(300).optional(),
  conditions: z.array(z.enum(['morning', 'afterBathroom', 'fasted', 'sameScale', 'similarClothing'])),
  note: z.string().max(500).default(''),
  source: z.enum(['manual', 'import']),
  officialWeekly: z.boolean(),
});

export const weeklyCheckInSchema = timestampedSchema.extend({
  localDate: localDateKeySchema,
  weightKg: z.number().min(30).max(350),
  weeklyAverageKg: z.number().min(30).max(350).optional(),
  waistCm: z.number().positive().max(300).optional(),
  energy: z.number().int().min(1).max(5),
  hunger: z.number().int().min(1).max(5),
  sleepQuality: z.number().int().min(1).max(5),
  recovery: z.number().int().min(1).max(5),
  gymPerformance: z.number().int().min(1).max(5),
  workoutsComplete: z.boolean(),
  foodLogsComplete: z.boolean(),
  unusualWeek: z.boolean(),
  note: z.string().max(1_000).default(''),
});

export const calibrationEvidenceSchema = z.object({
  loggedDays: z.number().int().nonnegative(),
  weightEntries: z.number().int().nonnegative(),
  officialCheckIns: z.number().int().nonnegative(),
  loggingAdherence: z.number().min(0).max(1),
  portionConfidence: confidenceSchema,
  hasMissingFoodPattern: z.boolean(),
  safetyFlagActive: z.boolean(),
  trendPeriods: z.number().int().nonnegative(),
  weeklyRatePercent: z.number().finite(),
  hunger: z.number().min(1).max(5).optional(),
  fatigue: z.number().min(1).max(5).optional(),
  performanceDecline: z.boolean(),
});

export const calorieRecommendationSchema = z.object({
  action: z.enum(['hold', 'increase', 'decrease', 'professionalReview']),
  deltaKcal: z.number().int().min(-100).max(100),
  reasonFa: z.string().min(1).max(1_000),
  confidence: confidenceSchema,
  requiresConfirmation: z.literal(true),
  blockedByInsufficientEvidence: z.boolean(),
});

export type WeightLog = z.infer<typeof weightLogSchema>;
export type WeeklyCheckIn = z.infer<typeof weeklyCheckInSchema>;
export type CalibrationEvidence = z.infer<typeof calibrationEvidenceSchema>;
export type CalorieRecommendation = z.infer<typeof calorieRecommendationSchema>;
