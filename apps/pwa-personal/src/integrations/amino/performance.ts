import type { AminoWorkout } from '@sofreh/workout/amino';

export interface WorkoutSummary { completedSets: number; totalReps: number; volumeByExercise: Record<string, number> }

export function summarizeWorkout(workout: AminoWorkout): WorkoutSummary {
  const summary: WorkoutSummary = { completedSets: 0, totalReps: 0, volumeByExercise: {} };
  for (const exercise of workout.exercises) {
    const exerciseId = exercise.exerciseId ?? exercise.id;
    for (const set of exercise.sets) {
      if (!set.done) continue;
      summary.completedSets += 1;
      summary.totalReps += set.reps ?? 0;
      if (exerciseId && set.weight !== undefined && set.reps !== undefined) {
        summary.volumeByExercise[exerciseId] = (summary.volumeByExercise[exerciseId] ?? 0) + set.weight * set.reps;
      }
    }
  }
  return summary;
}
