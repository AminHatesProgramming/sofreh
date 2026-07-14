import { z } from 'zod';

export const idSchema = z.string().min(1).max(120);
export const isoDateTimeSchema = z.string().datetime({ offset: true });
export const localDateKeySchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
export const confidenceSchema = z.enum(['high', 'medium', 'low']);
export const parserConfidenceSchema = z.enum(['exact', 'high', 'medium', 'low']);

export const timestampedSchema = z.object({
  id: idSchema,
  createdAt: isoDateTimeSchema,
  updatedAt: isoDateTimeSchema,
});

export const nutrientsSchema = z.object({
  calories: z.number().nonnegative().finite(),
  protein: z.number().nonnegative().finite(),
  carbohydrates: z.number().nonnegative().finite(),
  fat: z.number().nonnegative().finite(),
  fiber: z.number().nonnegative().finite().default(0),
  totalSugar: z.number().nonnegative().finite().default(0),
  addedOrFreeSugar: z.number().nonnegative().finite().optional(),
  saturatedFat: z.number().nonnegative().finite().default(0),
  sodium: z.number().nonnegative().finite().default(0),
});

export type Nutrients = z.infer<typeof nutrientsSchema>;
export type Confidence = z.infer<typeof confidenceSchema>;
