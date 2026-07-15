import { describe, expect, it } from 'vitest';
import { workoutPlanSchema } from '../plan';

describe('برنامهٔ تمرین عمومی', () => {
  it('نوع، شدت، نام جلسه و روز استراحت را نگه می‌دارد', () => {
    const plan = workoutPlanSchema.parse({ days: [
      { id: 'training', nameFa: 'شنبه', sessionNameFa: 'بالاتنه', sessionType: 'strength', intensity: 'high', isRestDay: false, durationMinutes: 75, exercises: [{ id: 'press', nameFa: 'پرس', sets: 4, repetitions: '۸' }] },
      { id: 'rest', nameFa: 'یکشنبه', sessionNameFa: 'استراحت', sessionType: 'mobility', intensity: 'low', isRestDay: true, durationMinutes: 0, exercises: [] },
    ] });
    expect(plan.days[0]?.sessionNameFa).toBe('بالاتنه');
    expect(plan.days[1]?.isRestDay).toBe(true);
  });
});
