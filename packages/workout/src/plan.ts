import { z } from 'zod';

export const workoutExerciseSchema = z.object({
  id: z.string().min(1),
  nameFa: z.string().min(1).max(120),
  sets: z.number().int().min(1).max(20),
  repetitions: z.string().min(1).max(40),
});

export const workoutDaySchema = z.object({
  id: z.string().min(1),
  nameFa: z.string().min(1).max(80),
  sessionNameFa: z.string().min(1).max(120),
  sessionType: z.enum(['strength', 'cardio', 'mobility', 'mixed', 'other']),
  intensity: z.enum(['low', 'moderate', 'high']),
  isRestDay: z.boolean(),
  durationMinutes: z.number().int().min(0).max(300),
  exercises: z.array(workoutExerciseSchema).max(30),
});

export const workoutPlanSchema = z.object({ days: z.array(workoutDaySchema).min(1).max(14) });
export type WorkoutPlan = z.infer<typeof workoutPlanSchema>;
