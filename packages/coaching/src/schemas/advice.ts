import { z } from 'zod';
import { confidenceSchema, idSchema } from '@sofreh/core';

export const adviceCardSchema = z.object({
  id: idSchema,
  titleFa: z.string().min(1).max(160),
  bodyFa: z.string().min(1).max(700),
  whyFa: z.string().min(1).max(500),
  actionLabelFa: z.string().max(100).optional(),
  actionType: z.string().max(80).optional(),
  priority: z.enum(['low', 'medium', 'high']),
  timing: z.enum(['morning', 'preWorkout', 'postWorkout', 'afternoon', 'dinner', 'evening']),
  expiresAt: z.string().datetime({ offset: true }).optional(),
  relatedNutrients: z.array(z.string().max(80)).max(10),
  generatedBy: z.enum(['rule', 'gemini']),
  confidence: confidenceSchema,
});

export const assistantActionSchema = z.object({
  type: z.enum([
    'ADD_FOOD_DRAFT', 'EDIT_FOOD_DRAFT', 'CREATE_MEAL_DRAFT', 'SHOW_DAILY_SUMMARY',
    'SHOW_WEEKLY_SUMMARY', 'OPEN_WEIGHT_CHECKIN', 'OPEN_PERSONAL_PORTION', 'SHOW_TARGET_EXPLANATION',
  ]),
  payload: z.record(z.string(), z.unknown()),
  requiresConfirmation: z.boolean(),
});

export type AdviceCard = z.infer<typeof adviceCardSchema>;
export type AssistantAction = z.infer<typeof assistantActionSchema>;
