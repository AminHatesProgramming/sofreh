import { weightLogSchema } from '@sofreh/coaching';
import type { Profile } from '@sofreh/core';
import { faPublic as fa } from '@sofreh/i18n';
import { Card, Field, PageHeading } from '@sofreh/ui';
import { useLiveQuery } from 'dexie-react-hooks';
import { useMemo, useState } from 'react';
import { db } from '../../db/database';
import { formatJalaliDate, formatNumber, localIsoDate } from '../../lib/format';

export function PublicReportsPage({ profile }: { profile: Profile }) {
  const weights = useLiveQuery(() => db.weightLogs.orderBy('createdAt').toArray(), [], []);
  const foods = useLiveQuery(() => db.foodEntries.toArray(), [], []);
  const [weight, setWeight] = useState(String(profile.currentWeightKg));
  const [waist, setWaist] = useState('');
  const [official, setOfficial] = useState(true);
  const [saved, setSaved] = useState(false);
  const number = (value: number, digits = 0) => formatNumber(value, profile.digitPreference, digits);
  const groupedCalories = useMemo(() => {
    const groups = new Map<string, number>();
    for (const food of foods ?? []) groups.set(food.localDate, (groups.get(food.localDate) ?? 0) + food.nutrients.calories);
    return [...groups.values()];
  }, [foods]);
  const chart = useMemo(() => {
    const points = (weights ?? []).slice(-12);
    if (points.length < 2) return '';
    const values = points.map((item) => item.weightKg);
    const min = Math.min(...values) - 0.5;
    const max = Math.max(...values) + 0.5;
    return points.map((item, index) => {
      const x = 8 + index * (284 / (points.length - 1));
      const y = 108 - ((item.weightKg - min) / Math.max(1, max - min)) * 96;
      return `${x},${y}`;
    }).join(' ');
  }, [weights]);

  const save = async () => {
    const timestamp = new Date().toISOString();
    const record = weightLogSchema.parse({
      id: `weight_${crypto.randomUUID()}`, createdAt: timestamp, updatedAt: timestamp,
      localDate: localIsoDate(new Date(), profile.timezone), weightKg: Number(weight),
      ...(waist.trim() ? { waistCm: Number(waist) } : {}), conditions: ['morning'], note: '', source: 'manual', officialWeekly: official,
    });
    await db.weightLogs.add(record);
    setSaved(true);
  };

  const averageCalories = groupedCalories.length ? groupedCalories.reduce((sum, value) => sum + value, 0) / groupedCalories.length : 0;
  return <div className="stack-xl"><PageHeading title={fa.publicReports.title} description={fa.publicReports.description} />
    <Card className="stack"><div className="form-grid"><Field label={fa.publicReports.weight}><input type="number" step="0.1" value={weight} onChange={(event) => setWeight(event.target.value)} /></Field><Field label={fa.publicReports.waist}><input type="number" step="0.1" value={waist} onChange={(event) => setWaist(event.target.value)} /></Field></div><label className="check-row"><input type="checkbox" checked={official} onChange={(event) => setOfficial(event.target.checked)} /><span>{fa.publicReports.official}</span></label><button className="primary-button" type="button" onClick={save}>{fa.publicReports.saveWeight}</button>{saved ? <p className="success" role="status">{fa.publicReports.weightSaved}</p> : null}</Card>
    <div className="target-grid"><Card><span>{fa.publicReports.loggedDays}</span><strong>{number(groupedCalories.length)}</strong></Card><Card><span>{fa.publicReports.averageCalories}</span><strong>{number(averageCalories)} {fa.common.calorie}</strong></Card></div>
    <Card className="stack"><h2>{fa.publicReports.chart}</h2>{chart ? <><svg className="weight-chart" viewBox="0 0 300 120" role="img" aria-label={fa.publicReports.chartLabel}><polyline points={chart} /></svg><div className="chart-labels">{(weights ?? []).slice(-2).map((item) => <span key={item.id}>{formatJalaliDate(new Date(`${item.localDate}T12:00:00`), profile.digitPreference)} · {number(item.weightKg, 1)}</span>)}</div></> : <p>{fa.publicReports.noWeights}</p>}</Card>
    <Card><h2>{fa.publicReports.weeklySummary}</h2><p>{fa.publicReports.steady}</p></Card>
  </div>;
}
