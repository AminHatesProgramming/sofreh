import { describe, expect, it } from 'vitest';
import { ewma, median, recommendCalories, weeklyRatePercent, type CalibrationEvidence } from '../index';

const reliable: CalibrationEvidence = { loggedDays: 16, weightEntries: 8, officialCheckIns: 2, loggingAdherence: 0.9, portionConfidence: 'high', hasMissingFoodPattern: false, safetyFlagActive: false, trendPeriods: 3, weeklyRatePercent: 0.5, performanceDecline: false };

describe('weight trend and calibration guardrails', () => {
  it('calculates robust median', () => expect(median([96, 95.8, 102, 95.9])).toBe(95.95));
  it('requires points for a median', () => expect(median([])).toBeNull());
  it('smooths without discarding the raw first point', () => expect(ewma([96, 95, 94], 0.5)).toEqual([96, 95.5, 94.75]));
  it('calculates weekly loss rate', () => expect(weeklyRatePercent(100, 99.5)).toBeCloseTo(0.5));
  it('holds in the target range', () => expect(recommendCalories(reliable)).toMatchObject({ action: 'hold', deltaKcal: 0, requiresConfirmation: true }));
  it('never lowers calories with incomplete logging', () => expect(recommendCalories({ ...reliable, weeklyRatePercent: 0.05, loggingAdherence: 0.6 })).toMatchObject({ action: 'hold', deltaKcal: 0, blockedByInsufficientEvidence: true }));
  it('suggests at most 100 kcal decrease only with reliable slow trend', () => expect(recommendCalories({ ...reliable, weeklyRatePercent: 0.1 })).toMatchObject({ action: 'decrease', deltaKcal: -100 }));
  it('suggests at most 100 kcal increase after repeated fast loss', () => expect(recommendCalories({ ...reliable, weeklyRatePercent: 0.8, trendPeriods: 2 })).toMatchObject({ action: 'increase', deltaKcal: 100 }));
  it('responds immediately to fast loss plus performance decline', () => expect(recommendCalories({ ...reliable, weeklyRatePercent: 1.1, trendPeriods: 1, performanceDecline: true })).toMatchObject({ action: 'increase', deltaKcal: 100 }));
  it('stops suggestions for active safety flags', () => expect(recommendCalories({ ...reliable, safetyFlagActive: true })).toMatchObject({ action: 'professionalReview', deltaKcal: 0 }));
});
