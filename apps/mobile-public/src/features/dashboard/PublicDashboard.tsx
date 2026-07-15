import type { Profile } from '@sofreh/core';
import { faPublic as fa } from '@sofreh/i18n';
import { addNutrients, calculatePersonalizedTargets, emptyNutrients, gradeProtein } from '@sofreh/nutrition';
import { Card, PageHeading, ProgressBar } from '@sofreh/ui';
import { useLiveQuery } from 'dexie-react-hooks';
import { useState } from 'react';
import { db } from '../../db/database';
import { formatJalaliDate, formatNumber, localIsoDate } from '../../lib/format';

export function PublicDashboard({ profile }: { profile: Profile }) {
  const [workoutDay, setWorkoutDay] = useState(true);
  const localDate = localIsoDate(new Date(), profile.timezone);
  const entries = useLiveQuery(() => db.foodEntries.where('localDate').equals(localDate).toArray(), [localDate], []);
  const consumed = addNutrients(entries?.map((entry) => entry.nutrients) ?? [emptyNutrients()]);
  const targets = calculatePersonalizedTargets(profile);
  const calories = workoutDay ? targets.workoutCalories : targets.restCalories;
  const carbohydrates = workoutDay ? targets.workoutCarbohydratesGrams : targets.restCarbohydratesGrams;
  const fiber = workoutDay ? targets.workoutFiberGrams : targets.restFiberGrams;
  const number = (value: number, digits = 0) => formatNumber(value, profile.digitPreference, digits);
  const safetyActive = Object.values(profile.safetyFlags).some(Boolean);

  const metrics = [
    [fa.nutrients.calories, consumed.calories, calories, fa.common.calorie],
    [fa.nutrients.protein, consumed.protein, targets.proteinGrams, fa.common.gram],
    [fa.nutrients.carbohydrates, consumed.carbohydrates, carbohydrates, fa.common.gram],
    [fa.nutrients.fat, consumed.fat, targets.fatGrams, fa.common.gram],
    [fa.nutrients.fiber, consumed.fiber, fiber, fa.common.gram],
  ] as const;

  return <div className="stack-xl">
    <PageHeading title={`${profile.name}، ${fa.dashboard.greeting}`} description={formatJalaliDate(new Date(), profile.digitPreference)} />
    <div className="segmented" role="group"><button type="button" className={workoutDay ? 'active' : ''} onClick={() => setWorkoutDay(true)}>{fa.dayType.mainWorkout}</button><button type="button" className={!workoutDay ? 'active' : ''} onClick={() => setWorkoutDay(false)}>{fa.dayType.rest}</button></div>
    {safetyActive ? <aside className="safety-note">{fa.safety.professionalReview}</aside> : null}
    <div className="metric-grid">{metrics.map(([label, value, target, unit]) => <Card key={label} className="metric-card"><span>{label}</span><strong>{number(value, 1)} <small>{unit}</small></strong><p>{fa.dashboard.target}: {number(target)} {unit}</p><ProgressBar value={value} max={target} label={label} /></Card>)}</div>
    <Card className="summary-card"><h2>{fa.dashboard.proteinGrade}</h2><strong>{gradeProtein(consumed.protein, targets.proteinGrams)}</strong></Card>
    <div className="target-grid">
      <Card><span>{fa.dashboard.maintenance}</span><strong>{number(targets.maintenanceCalories)} {fa.common.calorie}</strong></Card>
      <Card><span>{fa.dashboard.workoutTarget}</span><strong>{number(targets.workoutCalories)} {fa.common.calorie}</strong></Card>
      <Card><span>{fa.dashboard.restTarget}</span><strong>{number(targets.restCalories)} {fa.common.calorie}</strong></Card>
      <Card><span>{fa.dashboard.weeklyRate}</span><strong>{number(targets.weeklyLossMinKg, 2)} {fa.common.to} {number(targets.weeklyLossMaxKg, 2)} {fa.common.kilogram}</strong></Card>
    </div>
  </div>;
}
