import { faPublic as fa } from '@sofreh/i18n';
import { Card, Field, PageHeading } from '@sofreh/ui';
import { workoutPlanSchema, type WorkoutPlan } from '@sofreh/workout';
import { useLiveQuery } from 'dexie-react-hooks';
import { useEffect, useState } from 'react';
import { db } from '../../db/database';

const initialPlan: WorkoutPlan = { days: [{
  id: 'initial-day', nameFa: fa.workout.defaultDay, sessionNameFa: fa.workout.defaultSession,
  sessionType: 'strength', intensity: 'moderate', isRestDay: false, durationMinutes: 60,
  exercises: [{ id: 'initial-exercise', nameFa: fa.workout.defaultExercise, sets: 3, repetitions: fa.workout.defaultRepetitions }],
}] };

export function WorkoutPlanPage() {
  const record = useLiveQuery(() => db.settings.get('workout-plan'));
  const [plan, setPlan] = useState<WorkoutPlan>(initialPlan);
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    const parsed = workoutPlanSchema.safeParse(record?.value);
    if (parsed.success) setPlan(parsed.data);
  }, [record]);

  const updateDay = (dayIndex: number, patch: Partial<WorkoutPlan['days'][number]>) => setPlan((current) => ({ days: current.days.map((day, index) => index === dayIndex ? { ...day, ...patch } : day) }));
  const updateExercise = (dayIndex: number, exerciseIndex: number, patch: Partial<WorkoutPlan['days'][number]['exercises'][number]>) => setPlan((current) => ({ days: current.days.map((day, index) => index === dayIndex ? { ...day, exercises: day.exercises.map((exercise, childIndex) => childIndex === exerciseIndex ? { ...exercise, ...patch } : exercise) } : day) }));
  const addDay = () => setPlan((current) => ({ days: [...current.days, {
    id: crypto.randomUUID(), nameFa: fa.workout.defaultDay, sessionNameFa: fa.workout.defaultSession,
    sessionType: 'strength', intensity: 'moderate', isRestDay: false, durationMinutes: 60, exercises: [],
  }] }));
  const addExercise = (dayIndex: number) => setPlan((current) => ({ days: current.days.map((day, index) => index === dayIndex ? { ...day, exercises: [...day.exercises, { id: crypto.randomUUID(), nameFa: fa.workout.defaultExercise, sets: 3, repetitions: fa.workout.defaultRepetitions }] } : day) }));
  const removeDay = (dayIndex: number) => setPlan((current) => ({ days: current.days.filter((_, index) => index !== dayIndex) }));
  const removeExercise = (dayIndex: number, exerciseIndex: number) => setPlan((current) => ({ days: current.days.map((day, index) => index === dayIndex ? { ...day, exercises: day.exercises.filter((_, childIndex) => childIndex !== exerciseIndex) } : day) }));
  const save = async () => {
    const valid = workoutPlanSchema.parse(plan);
    const timestamp = new Date().toISOString();
    await db.settings.put({ id: 'workout-plan', key: 'workout-plan', value: valid, createdAt: record?.createdAt ?? timestamp, updatedAt: timestamp });
    setSaved(true);
  };

  return <div className="stack-xl"><PageHeading title={fa.workout.title} description={fa.workout.description} action={<button type="button" className="secondary-button" onClick={addDay}>{fa.workout.addDay}</button>} />
    {plan.days.map((day, dayIndex) => <Card key={day.id} className="stack"><div className="form-grid">
      <Field label={fa.workout.dayName}><input value={day.nameFa} onChange={(event) => updateDay(dayIndex, { nameFa: event.target.value })} /></Field>
      <Field label={fa.workout.sessionName}><input value={day.sessionNameFa} onChange={(event) => updateDay(dayIndex, { sessionNameFa: event.target.value })} /></Field>
      <Field label={fa.workout.dayKind}><select value={day.isRestDay ? 'rest' : 'training'} onChange={(event) => updateDay(dayIndex, { isRestDay: event.target.value === 'rest', durationMinutes: event.target.value === 'rest' ? 0 : Math.max(day.durationMinutes, 10) })}><option value="training">{fa.workout.trainingDay}</option><option value="rest">{fa.workout.restDay}</option></select></Field>
      <Field label={fa.workout.sessionType}><select value={day.sessionType} onChange={(event) => updateDay(dayIndex, { sessionType: event.target.value as WorkoutPlan['days'][number]['sessionType'] })}><option value="strength">{fa.workout.strength}</option><option value="cardio">{fa.workout.cardio}</option><option value="mobility">{fa.workout.mobility}</option><option value="mixed">{fa.workout.mixed}</option><option value="other">{fa.workout.other}</option></select></Field>
      <Field label={fa.workout.intensity}><select value={day.intensity} onChange={(event) => updateDay(dayIndex, { intensity: event.target.value as WorkoutPlan['days'][number]['intensity'] })}><option value="low">{fa.workout.lowIntensity}</option><option value="moderate">{fa.workout.moderateIntensity}</option><option value="high">{fa.workout.highIntensity}</option></select></Field>
      <Field label={fa.workout.duration}><input type="number" min={day.isRestDay ? 0 : 10} disabled={day.isRestDay} value={day.durationMinutes} onChange={(event) => updateDay(dayIndex, { durationMinutes: Number(event.target.value) })} /></Field>
    </div>{day.isRestDay ? null : day.exercises.map((exercise, exerciseIndex) => <div className="exercise-row" key={exercise.id}>
      <Field label={fa.workout.exerciseName}><input value={exercise.nameFa} onChange={(event) => updateExercise(dayIndex, exerciseIndex, { nameFa: event.target.value })} /></Field>
      <Field label={fa.workout.sets}><input type="number" value={exercise.sets} onChange={(event) => updateExercise(dayIndex, exerciseIndex, { sets: Number(event.target.value) })} /></Field>
      <Field label={fa.workout.repetitions}><input value={exercise.repetitions} onChange={(event) => updateExercise(dayIndex, exerciseIndex, { repetitions: event.target.value })} /></Field>
      <button type="button" className="text-button danger" onClick={() => removeExercise(dayIndex, exerciseIndex)}>{fa.common.delete}</button>
    </div>)}<div className="button-row">{day.isRestDay ? null : <button type="button" className="secondary-button" onClick={() => addExercise(dayIndex)}>{fa.workout.addExercise}</button>}{plan.days.length > 1 ? <button type="button" className="text-button danger" onClick={() => removeDay(dayIndex)}>{fa.common.delete}</button> : null}</div></Card>)}
    <button type="button" className="primary-button" onClick={save}>{fa.workout.savePlan}</button>{saved ? <p className="success" role="status">{fa.profile.saved}</p> : null}
  </div>;
}
