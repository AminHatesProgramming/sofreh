import { deterministicAdvice } from '@sofreh/coaching';
import type { Profile } from '@sofreh/core';
import { faPublic as fa } from '@sofreh/i18n';
import { addNutrients, calculatePersonalizedTargets, emptyNutrients, gradeProtein } from '@sofreh/nutrition';
import { Card, PageHeading } from '@sofreh/ui';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../../db/database';
import { localIsoDate } from '../../lib/format';

export function PublicGuidePage({ profile }: { profile: Profile }) {
  const localDate = localIsoDate(new Date(), profile.timezone);
  const entries = useLiveQuery(() => db.foodEntries.where('localDate').equals(localDate).toArray(), [localDate], []);
  const consumed = addNutrients(entries?.map((entry) => entry.nutrients) ?? [emptyNutrients()]);
  const targets = calculatePersonalizedTargets(profile);
  const hour = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: profile.timezone }).format(new Date()));
  const advice = deterministicAdvice({
    hour, dayType: 'mainWorkout', caloriesConsumed: consumed.calories, calorieTarget: targets.workoutCalories,
    proteinConsumed: consumed.protein, proteinTarget: targets.proteinGrams, fiberConsumed: consumed.fiber, dinnerPending: true,
  });
  const ranges = [...new Set([0.45, 0.62, 0.78, 0.9, 1, 1.1, 1.2].map((ratio) => gradeProtein(targets.proteinGrams * ratio, targets.proteinGrams)))];

  return <div className="stack-xl"><PageHeading title={fa.guide.title} description={fa.guide.description} />
    <aside className="safety-note">{fa.guide.localOnly}</aside>
    <div className="target-grid"><Card><h2>{fa.guide.preWorkout}</h2><p>{fa.guide.preWorkoutBody}</p></Card><Card><h2>{fa.guide.postWorkout}</h2><p>{fa.guide.postWorkoutBody}</p></Card></div>
    <section className="stack"><h2>{fa.guide.daily}</h2>{advice.map((item) => <Card key={item.id}><h3>{item.titleFa}</h3><p>{item.bodyFa}</p><small>{item.whyFa}</small></Card>)}</section>
    <Card><h2>{fa.guide.ranges}</h2><div className="range-list">{ranges.map((range) => <span key={range}>{range}</span>)}</div></Card>
  </div>;
}
