import { emptyNutrients, foodEntrySchema } from '@sofreh/nutrition';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { createBackup, deleteAllLocalData, importBackup } from './backup';
import { db } from './database';

describe('local database backup', () => {
  beforeEach(async () => { await db.delete(); await db.open(); });
  afterAll(async () => db.close());

  it('exports, clears and restores validated data', async () => {
    const timestamp = new Date().toISOString();
    await db.foodEntries.add(foodEntrySchema.parse({ id: 'entry_1', createdAt: timestamp, updatedAt: timestamp, localDate: '2026-07-14', mealType: 'lunch', nameFa: 'برنج', amount: 1, unit: 'کفگیر', nutrients: { ...emptyNutrients(), calories: 200, protein: 4 }, confidence: 'medium', source: 'manual', assumptionsFa: ['تخمین خانگی'], notes: '' }));
    const backup = await createBackup();
    await deleteAllLocalData();
    expect(await db.foodEntries.count()).toBe(0);
    await importBackup(backup);
    expect(await db.foodEntries.get('entry_1')).toMatchObject({ nameFa: 'برنج', confidence: 'medium' });
  });

  it('rejects malformed imports without deleting existing data', async () => {
    const timestamp = new Date().toISOString();
    await db.foodEntries.add(foodEntrySchema.parse({ id: 'safe', createdAt: timestamp, updatedAt: timestamp, localDate: '2026-07-14', mealType: 'snack', nameFa: 'سیب', amount: 1, unit: 'عدد', nutrients: { ...emptyNutrients(), calories: 80 }, confidence: 'high', source: 'manual', assumptionsFa: [], notes: '' }));
    await expect(importBackup({ format: 'wrong' })).rejects.toThrow();
    expect(await db.foodEntries.get('safe')).toBeDefined();
  });
});
