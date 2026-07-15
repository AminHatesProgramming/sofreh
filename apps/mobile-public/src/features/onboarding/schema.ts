import { profileSchema, safetyFlagsSchema } from '@sofreh/core';
import { z } from 'zod';

export const publicProfileSchema = profileSchema.extend({
  activityLevel: z.enum(['sedentary', 'light', 'moderate', 'active', 'veryActive']),
  trainingDaysPerWeek: z.number().int().min(0).max(7),
  trainingWeekdays: z.array(z.number().int().min(0).max(6)).max(7),
  workoutType: z.string().min(1).max(120),
  workoutDurationMinutes: z.number().int().min(10).max(300),
  goal: z.enum(['fatLoss', 'maintain', 'muscleGain']),
  privacyAcceptedAt: z.string().datetime({ offset: true }),
  canCook: z.boolean(),
  safetyFlags: safetyFlagsSchema.extend({
    pregnancy: z.boolean(),
    physicianDiet: z.boolean(),
    unexplainedRapidLoss: z.boolean(),
    severeSymptoms: z.boolean(),
  }),
});
