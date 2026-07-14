import { describe, expect, it } from 'vitest';
import { addNutrients, emptyNutrients, gradeProtein, localDateKey, scaleNutrients, selectDailyTarget } from '../index';

const label = { ...emptyNutrients(), calories: 120, protein: 5, carbohydrates: 20, fat: 2, fiber: 1, totalSugar: 3, saturatedFat: 0.5, sodium: 200 };

describe('nutrition calculations', () => {
  it('scales a per-100g label using tested rounding', () => {
    expect(scaleNutrients(label, 50, 100)).toMatchObject({ calories: 60, protein: 2.5, sodium: 100 });
  });
  it('scales a per-serving label', () => {
    expect(scaleNutrients(label, 1.5, 1)).toMatchObject({ calories: 180, protein: 7.5 });
  });
  it('rejects an invalid basis', () => expect(() => scaleNutrients(label, 1, 0)).toThrow(RangeError));
  it('adds nutrient totals without losing optional sugar', () => {
    const total = addNutrients([{ ...label, addedOrFreeSugar: 2 }, { ...label, addedOrFreeSugar: 3 }]);
    expect(total).toMatchObject({ calories: 240, protein: 10, addedOrFreeSugar: 5 });
  });
  it('selects each default day target and allows edits', () => {
    expect(selectDailyTarget('mainWorkout').calories).toBe(2600);
    expect(selectDailyTarget('optionalWorkout').calories).toBe(2550);
    expect(selectDailyTarget('rest', { calories: 2300 }).calories).toBe(2300);
  });
  it.each([[89, 'بسیار ضعیف'], [100, 'ضعیف'], [130, 'متوسط'], [150, 'خوب'], [170, 'ایده‌آل'], [190, 'عالی'], [200, 'بیشتر از هدف تنظیم‌شده']])('grades 170g target at %s', (value, grade) => expect(gradeProtein(Number(value))).toBe(grade));
  it('uses percentage grading for edited protein targets', () => expect(gradeProtein(94, 100)).toBe('ایده‌آل'));
  it('uses the profile timezone rather than UTC date', () => {
    expect(localDateKey(new Date('2026-01-01T21:00:00Z'), 'Asia/Tehran')).toBe('2026-01-02');
  });
});
