import { describe, expect, it } from 'vitest';
import { calculatePersonalizedTargets } from '../personalization';

describe('شخصی‌سازی هدف‌های تغذیه', () => {
  it('هدف روز تمرین را بالاتر از استراحت و در بازهٔ ایمن می‌سازد', () => {
    const result = calculatePersonalizedTargets({
      age: 30,
      sex: 'male',
      currentWeightKg: 90,
      heightCm: 180,
      averageSteps: 7_000,
      trainingExperience: 'intermediate',
      targetLossMinPercent: 0.3,
      targetLossMaxPercent: 0.6,
    });
    expect(result.workoutCalories).toBeGreaterThan(result.restCalories);
    expect(result.proteinGrams).toBe(162);
    expect(result.restFiberGrams).toBeGreaterThanOrEqual(20);
    expect(result.weeklyLossMinKg).toBeCloseTo(0.27);
  });
});
