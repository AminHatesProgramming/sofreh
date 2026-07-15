import { z } from 'zod';
import {
  confidenceSchema,
  idSchema,
  localDateKeySchema,
  nutrientsSchema,
  parserConfidenceSchema,
  timestampedSchema,
} from '@sofreh/core';

export const householdUnitSchema = z.enum([
  'گرم', 'کیلوگرم', 'میلی‌لیتر', 'لیتر', 'کفگیر', 'کف دست', 'مشت', 'پیاله',
  'کاسه', 'بشقاب', 'لیوان', 'استکان', 'فنجان', 'قاشق غذاخوری', 'قاشق چای‌خوری',
  'ملاقه', 'تکه', 'عدد', 'برش', 'بسته', 'پیمانه', 'اسکوپ', 'سیخ', 'ران', 'سینه', 'لقمه',
]);

export const parsedFoodItemSchema = z.object({
  originalText: z.string().min(1).max(1_000),
  normalizedNameFa: z.string().min(1).max(200),
  normalizedNameEn: z.string().max(200).optional(),
  quantity: z.number().positive().finite(),
  unit: z.string().min(1).max(50),
  portionModifier: z.string().max(50).optional(),
  preparation: z.string().max(50).optional(),
  estimatedGrams: z.number().positive().optional(),
  minEstimatedGrams: z.number().positive().optional(),
  maxEstimatedGrams: z.number().positive().optional(),
  parserConfidence: parserConfidenceSchema,
  needsConfirmation: z.boolean(),
  assumptionsFa: z.array(z.string().max(300)).max(20),
  warningsFa: z.array(z.string().max(300)).max(20),
  candidateFoodIds: z.array(idSchema).max(20),
  parserSource: z.enum(['local', 'gemini']),
});

export const resolvedFoodSchema = z.object({
  id: idSchema,
  nameFa: z.string().min(1).max(200),
  nameEn: z.string().max(200).optional(),
  source: z.enum(['user', 'personalPortion', 'recipe', 'iranian', 'cache', 'usda', 'openFoodFacts', 'aiEstimate']),
  sourceRecordId: z.string().max(160).optional(),
  servingDescription: z.string().min(1).max(200),
  grams: z.number().positive(),
  nutrients: nutrientsSchema,
  confidence: confidenceSchema,
  minEstimate: z.number().nonnegative().optional(),
  maxEstimate: z.number().nonnegative().optional(),
  assumptionsFa: z.array(z.string().max(300)),
  lastVerifiedAt: z.string().datetime({ offset: true }).optional(),
});

export const foodEntrySchema = timestampedSchema.extend({
  localDate: localDateKeySchema,
  mealType: z.enum(['breakfast', 'lunch', 'dinner', 'snack', 'preWorkout', 'postWorkout']),
  foodId: idSchema.optional(),
  nameFa: z.string().min(1).max(200),
  amount: z.number().positive(),
  unit: z.string().min(1).max(60),
  grams: z.number().positive().optional(),
  nutrients: nutrientsSchema,
  confidence: confidenceSchema,
  source: z.enum(['manual', 'custom', 'label', 'recipe', 'parsed', 'copied']),
  assumptionsFa: z.array(z.string().max(300)),
  notes: z.string().max(500).default(''),
});

export const customFoodSchema = timestampedSchema.extend({
  nameFa: z.string().min(1).max(200),
  brand: z.string().max(160).optional(),
  servingAmount: z.number().positive(),
  servingUnit: z.enum(['g', 'ml', 'serving']),
  nutrients: nutrientsSchema,
});

export const portionProfileSchema = timestampedSchema.extend({
  foodId: idSchema,
  unit: z.string().min(1).max(60),
  modifier: z.string().max(60).default('معمولی'),
  grams: z.number().positive().max(5_000),
  sampleCount: z.number().int().min(1),
  confidence: confidenceSchema,
  ignoredUntil: z.string().datetime({ offset: true }).optional(),
});

export const nutritionLabelDraftSchema = timestampedSchema.extend({
  basis: z.enum(['perServing', 'per100g', 'perPackage']),
  basisAmount: z.number().positive(),
  consumedAmount: z.number().positive(),
  consumedUnit: z.enum(['g', 'serving', 'package']),
  nutrients: nutrientsSchema,
  uncertainFields: z.array(z.string()).default([]),
  confirmed: z.boolean().default(false),
});

export type ParsedFoodItem = z.infer<typeof parsedFoodItemSchema>;
export type ResolvedFood = z.infer<typeof resolvedFoodSchema>;
export type FoodEntry = z.infer<typeof foodEntrySchema>;
export type CustomFood = z.infer<typeof customFoodSchema>;
export type PortionProfile = z.infer<typeof portionProfileSchema>;
export type NutritionLabelDraft = z.infer<typeof nutritionLabelDraftSchema>;
