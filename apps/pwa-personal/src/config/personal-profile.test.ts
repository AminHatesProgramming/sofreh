import { describe, expect, it } from 'vitest';
import { personalProfileDefaults } from './personal-profile';

describe('پروفایل نسخهٔ شخصی', () => {
  it('مقادیر آغازین امین را فقط در ورودی شخصی نگه می‌دارد', () => {
    expect(personalProfileDefaults).toMatchObject({
      name: 'امین', age: 22, sex: 'male', currentWeightKg: 96, heightCm: 194,
      averageSteps: 5_000, sleepHours: 7, targetLossMinPercent: 0.35, targetLossMaxPercent: 0.65,
      ownsFoodScale: false, budgetLevel: 'student', mostlyFamilyMeals: true,
    });
  });
});
