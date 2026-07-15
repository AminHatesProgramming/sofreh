import { describe, expect, it } from 'vitest';
import { scheduledDayType } from './day-type';

describe('تقویم تمرین نسخهٔ شخصی', () => {
  it('چهار روز اصلی دارد و روز استراحت را اجباری نمی‌کند', () => {
    const week = Array.from({ length: 7 }, (_, day) => scheduledDayType(new Date(2026, 6, 12 + day)));
    expect(week.filter((value) => value === 'mainWorkout')).toHaveLength(4);
    expect(week).not.toContain('rest');
  });
});
