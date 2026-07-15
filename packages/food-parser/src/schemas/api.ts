import { z } from 'zod';
import { adviceCardSchema } from '@sofreh/coaching';
import { nutrientsSchema } from '@sofreh/core';
import { parsedFoodItemSchema, resolvedFoodSchema } from '@sofreh/nutrition';

export const parseFoodRequestSchema = z.object({
  text: z.string().trim().min(1).max(2_000),
  locale: z.literal('fa-IR').default('fa-IR'),
  knownPortions: z.array(z.object({ foodId: z.string(), unit: z.string(), grams: z.number().positive() })).max(50).default([]),
});
export const parseFoodResponseSchema = z.object({ items: z.array(parsedFoodItemSchema).min(1).max(20) });

export const parseLabelTextRequestSchema = z.object({ text: z.string().trim().min(1).max(4_000) });
export const parseLabelResponseSchema = z.object({
  basis: z.enum(['perServing', 'per100g', 'perPackage']),
  basisAmount: z.number().positive(),
  nutrients: nutrientsSchema,
  uncertainFields: z.array(z.string()),
});

export const imageLabelRequestSchema = z.object({
  imageBase64: z.string().min(100).max(4_000_000),
  mimeType: z.enum(['image/jpeg', 'image/png', 'image/webp']),
});

export const unknownFoodRequestSchema = z.object({
  nameFa: z.string().min(1).max(200),
  descriptionFa: z.string().max(1_000),
  estimatedGrams: z.number().positive().max(5_000),
});
export const unknownFoodResponseSchema = z.object({ food: resolvedFoodSchema });

export const dailyAdviceRequestSchema = z.object({
  localTime: z.string().datetime({ offset: true }),
  dayType: z.enum(['mainWorkout', 'optionalWorkout', 'rest']),
  workoutPlanned: z.boolean(),
  workoutCompleted: z.boolean(),
  consumed: nutrientsSchema,
  remainingCalories: z.number().finite(),
  remainingProtein: z.number().finite(),
  dinnerPending: z.boolean(),
  safetyFlagActive: z.boolean(),
  availableFoods: z.array(z.string().max(100)).max(30),
});
export const dailyAdviceResponseSchema = z.object({ cards: z.array(adviceCardSchema).max(3) });

export const mealOptionSchema = z.object({
  id: z.string(),
  titleFa: z.string(),
  foods: z.array(z.object({ nameFa: z.string(), portionFa: z.string(), estimatedGrams: z.number().positive() })),
  nutrients: nutrientsSchema,
  confidence: z.enum(['high', 'medium', 'low']),
  assumptionsFa: z.array(z.string()),
  whyFa: z.string(),
});
export const mealOptionsResponseSchema = z.object({ options: z.array(mealOptionSchema).min(2).max(4) });

export const safeErrorSchema = z.object({
  error: z.object({ code: z.string(), messageFa: z.string(), retryable: z.boolean() }),
});
