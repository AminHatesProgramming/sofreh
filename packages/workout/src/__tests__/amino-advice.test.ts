import { describe, expect, it } from 'vitest';
import { deterministicAdvice } from '@sofreh/coaching';
import { aminoStorageSchema, estimateNetExerciseCalories } from '../amino';

describe('Amino and advice', () => {
  it('accepts old partial Amino records without mutating them', () => {
    expect(aminoStorageSchema.safeParse({ workouts: [{ workoutTitle: 'سینه', exercises: [] }] }).success).toBe(true);
  });
  it('rejects malformed Amino roots', () => expect(aminoStorageSchema.safeParse('bad').success).toBe(false));
  it('calculates a lower, central and upper net MET estimate', () => {
    expect(estimateNetExerciseCalories({ weightKg: 96, durationMinutes: 90, metLow: 3.5, metCentral: 4.25, metHigh: 5 })).toEqual({ lower: 360, central: 468, upper: 576 });
  });
  it('does not add exercise estimates to a food target', () => {
    const result = estimateNetExerciseCalories({ weightKg: 96, durationMinutes: 90, metLow: 3.5, metCentral: 4.25, metHigh: 5 });
    expect(result).not.toHaveProperty('foodAllowance');
  });
  it('returns at most three deterministic advice cards', () => {
    const cards = deterministicAdvice({ hour: 18, dayType: 'mainWorkout', caloriesConsumed: 2400, calorieTarget: 2600, proteinConsumed: 80, proteinTarget: 170, fiberConsumed: 8, dinnerPending: true });
    expect(cards.length).toBeLessThanOrEqual(3);
    expect(cards.every((card) => card.generatedBy === 'rule')).toBe(true);
  });
});
