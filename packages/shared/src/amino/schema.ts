import { z } from 'zod';

export const aminoSetSchema = z.object({
  weight: z.number().nonnegative().optional(),
  reps: z.number().int().nonnegative().optional(),
  done: z.boolean().optional(),
}).passthrough();

export const aminoExerciseSchema = z.object({
  id: z.string().optional(),
  exerciseId: z.string().optional(),
  name: z.string().optional(),
  sets: z.array(aminoSetSchema).default([]),
}).passthrough();

export const aminoWorkoutSchema = z.object({
  programVersion: z.union([z.string(), z.number()]).optional(),
  workoutId: z.string().optional(),
  workoutDay: z.union([z.string(), z.number()]).optional(),
  workoutTitle: z.string().optional(),
  startedAt: z.union([z.string(), z.number()]).optional(),
  finishedAt: z.union([z.string(), z.number()]).optional(),
  completion: z.number().min(0).max(1).optional(),
  exercises: z.array(aminoExerciseSchema).default([]),
  sessionNote: z.string().optional(),
  sessionRpe: z.number().min(1).max(10).optional(),
}).passthrough();

export const aminoStorageSchema = z.union([
  z.object({ workouts: z.array(aminoWorkoutSchema).default([]) }).passthrough(),
  z.array(aminoWorkoutSchema),
]);

export type AminoWorkout = z.infer<typeof aminoWorkoutSchema>;

export function estimateNetExerciseCalories(input: { weightKg: number; durationMinutes: number; metLow: number; metCentral: number; metHigh: number }) {
  const hours = input.durationMinutes / 60;
  const estimate = (met: number) => Math.max(0, Math.round((Math.max(met - 1, 0) * input.weightKg * hours)));
  return { lower: estimate(input.metLow), central: estimate(input.metCentral), upper: estimate(input.metHigh) };
}
