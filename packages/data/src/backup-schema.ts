import { z } from 'zod';

export const backupTableNames = [
  'profiles', 'settings', 'dailyTargets', 'dailyLogs', 'foodEntries', 'customFoods',
  'foodAliases', 'portionProfiles', 'favoriteFoods', 'favoriteMeals', 'recipes',
  'recipeIngredients', 'pantryItems', 'weightLogs', 'waistLogs', 'weeklyCheckIns',
  'calibrationSnapshots', 'workoutImports', 'performanceSnapshots', 'adviceCards',
  'adviceFeedback', 'assistantDrafts', 'nutritionLabelDrafts', 'apiCache', 'syncQueue', 'notifications',
] as const;

const tableDataSchema = z.array(z.record(z.string(), z.unknown())).max(100_000);

export const backupSchema = z.object({
  format: z.literal('sofreh-backup'),
  version: z.literal(1),
  variant: z.enum(['personal', 'public']).optional(),
  exportedAt: z.string().datetime({ offset: true }),
  appVersion: z.string(),
  tables: z.object(Object.fromEntries(backupTableNames.map((name) => [name, tableDataSchema]))),
});

export type SofrehBackup = z.infer<typeof backupSchema>;
