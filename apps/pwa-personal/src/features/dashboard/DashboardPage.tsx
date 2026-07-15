import { fa, formatFa } from "@sofreh/i18n";
import { deterministicAdvice } from '@sofreh/coaching';
import type { Profile } from '@sofreh/core';
import { addNutrients, defaultTargets, gradeProtein } from '@sofreh/nutrition';
import { useLiveQuery } from 'dexie-react-hooks';
import { Link } from 'react-router-dom';
import { Card } from '../../components/Card';
import { MetricRing } from '../../components/MetricRing';
import { db } from '../../db/database';
import { MealsToday } from '../food/MealsToday';
import { dateFa, formatNumber } from '../../lib/format';
import { dayTypeLabels, scheduledDayType } from '../../lib/day-type';
import { useToday } from '../../hooks/use-today';
import { useUiStore } from '../../state/ui-store';
export function DashboardPage({ profile }: {
    profile: Profile;
}) {
    const today = useToday(profile.timezone);
    const entries = useLiveQuery(() => db.foodEntries.where('localDate').equals(today).sortBy('createdAt'), [today]) ?? [];
    const weightLogs = useLiveQuery(() => db.weightLogs.orderBy('localDate').reverse().limit(2).toArray(), []) ?? [];
    const override = useUiStore((state) => state.dayOverrides[today]);
    const setOverride = useUiStore((state) => state.setDayOverride);
    const dayType = override ?? scheduledDayType();
    const savedTargets = useLiveQuery(() => db.dailyTargets.where('dayType').equals(dayType).sortBy('activeFrom'), [dayType]) ?? [];
    const savedTarget = savedTargets.at(-1);
    const target = savedTarget ? { calories: savedTarget.calories, protein: savedTarget.protein, fat: savedTarget.fat } : defaultTargets[dayType];
    const total = addNutrients(entries.map((entry) => entry.nutrients));
    const remainingCalories = target.calories - total.calories;
    const remainingProtein = Math.max(0, target.protein - total.protein);
    const advice = deterministicAdvice({ hour: new Date().getHours(), dayType, caloriesConsumed: total.calories, calorieTarget: target.calories, proteinConsumed: total.protein, proteinTarget: target.protein, fiberConsumed: total.fiber, dinnerPending: !entries.some((entry) => entry.mealType === 'dinner') });
    return <>
    <header className="mb-5 flex items-start justify-between gap-4"><div><p className="eyebrow">{fa.personalGenerated.dashboardpage_37}{dateFa.format(new Date())}</p><h1 className="mt-1 text-3xl font-black text-jade-800">{fa.personalGenerated.dashboardpage_38}</h1><p className="mt-2 text-sm text-stone-600">{dayTypeLabels[dayType]}{fa.personalGenerated.dashboardpage_39}</p></div><img src="/sofreh/brand/sofreh-symbol.svg" alt="" className="h-16 w-16 rounded-2xl"/></header>

    <Card className="mb-4" title={fa.personalGenerated.dashboardpage_40} subtitle={fa.personalGenerated.dashboardpage_41}><div className="grid grid-cols-3 gap-2" role="group" aria-label={fa.personalGenerated.dashboardpage_40}>{(['rest', 'mainWorkout', 'optionalWorkout'] as const).map((type) => <button key={type} type="button" onClick={() => setOverride(today, type)} className={`min-h-12 rounded-xl px-2 text-xs font-bold ${dayType === type ? 'bg-jade-700 text-white' : 'bg-cream-200 text-stone-700'}`} aria-pressed={dayType === type}>{dayTypeLabels[type]}</button>)}</div></Card>

    <section className="mb-4 grid gap-4 md:grid-cols-2"><Card><MetricRing value={total.calories} target={target.calories} label={fa.personalGenerated.dashboardpage_42} unit={fa.personalGenerated.dashboardpage_43}/><div className="mt-2 rounded-xl bg-cream-200 p-3 text-center text-sm"><strong>{formatNumber(Math.abs(remainingCalories), true)}</strong>{fa.personalGenerated.dashboardpage_42}{remainingCalories >= 0 ? fa.personalGenerated.dashboardpage_44 : fa.personalGenerated.dashboardpage_45}</div></Card><Card><MetricRing value={total.protein} target={target.protein} label={fa.personalGenerated.dashboardpage_46} unit={fa.personalGenerated.dashboardpage_47} color="#c49a3a"/><div className="mt-2 rounded-xl bg-cream-200 p-3 text-center text-sm"><strong>{formatNumber(remainingProtein)}</strong>{fa.personalGenerated.dashboardpage_48}{gradeProtein(total.protein, target.protein)}</div></Card></section>

    <Card title={fa.personalGenerated.dashboardpage_49} subtitle={fa.personalGenerated.dashboardpage_50} className="mb-4"><div className="grid gap-3 md:grid-cols-3">{advice.map((card) => <article key={card.id} className="rounded-2xl border border-jade-100 bg-jade-50/60 p-4"><div className="mb-2 flex items-center justify-between gap-2"><h3 className="font-extrabold text-jade-800">{card.titleFa}</h3><span className="text-[10px] text-stone-500">{fa.personalGenerated.dashboardpage_51}{card.confidence === 'high' ? fa.personalGenerated.dashboardpage_52 : fa.personalGenerated.dashboardpage_53}</span></div><p className="text-xs leading-6 text-stone-700">{card.bodyFa}</p><details className="mt-2 text-xs text-jade-700"><summary className="cursor-pointer font-bold">{fa.personalGenerated.dashboardpage_54}</summary><p className="mt-2 leading-6">{card.whyFa}</p></details></article>)}</div></Card>

    <Card title={fa.personalGenerated.dashboardpage_55} subtitle={fa.personalGenerated.dashboardpage_56} className="mb-4"><Link to="/log" className="flex min-h-14 items-center justify-between rounded-2xl border border-jade-100 bg-white px-4 text-sm text-stone-500"><span>{fa.personalGenerated.dashboardpage_57}</span><span className="font-black text-jade-700">＋</span></Link></Card>

    <div className="mb-4"><MealsToday entries={entries}/></div>

    <section className="mb-4 grid gap-4 md:grid-cols-2"><Card title={fa.personalGenerated.dashboardpage_58}><details><summary className="cursor-pointer text-sm font-bold text-jade-700">{fa.personalGenerated.dashboardpage_59}</summary><dl className="mt-4 grid grid-cols-2 gap-3 text-sm">{[[fa.personalGenerated.dashboardpage_60, total.carbohydrates, fa.personalGenerated.dashboardpage_47], [fa.personalGenerated.dashboardpage_61, total.fat, fa.personalGenerated.dashboardpage_47], [fa.personalGenerated.dashboardpage_62, total.fiber, fa.personalGenerated.dashboardpage_47], [fa.personalGenerated.dashboardpage_63, total.totalSugar, fa.personalGenerated.dashboardpage_47], [fa.personalGenerated.dashboardpage_64, total.saturatedFat, fa.personalGenerated.dashboardpage_47], [fa.personalGenerated.dashboardpage_65, total.sodium, fa.personalGenerated.dashboardpage_66]].map(([label, value, unit]) => <div key={String(label)} className="rounded-xl bg-cream-200 p-3"><dt className="text-xs text-stone-500">{label}</dt><dd className="mt-1 font-black">{formatNumber(Number(value))} {unit}</dd></div>)}</dl></details></Card><Card title={fa.personalGenerated.dashboardpage_67} action={<Link className="text-xs font-bold text-jade-700" to="/reports">{fa.personalGenerated.assistantpage_31}</Link>}><p className="text-2xl font-black text-jade-800">{weightLogs[0] ? formatFa(fa.personalGenerated.dashboardpage_68, [formatNumber(weightLogs[0].weightKg)]) : fa.personalGenerated.dashboardpage_69}</p>{weightLogs.length > 1 && <p className="mt-2 text-xs text-stone-500">{fa.personalGenerated.dashboardpage_70}{formatNumber(weightLogs[0]!.weightKg - weightLogs[1]!.weightKg)}{fa.personalGenerated.dashboardpage_71}</p>}<p className="mt-3 text-xs leading-6 text-stone-500">{fa.personalGenerated.dashboardpage_72}</p></Card></section>

    <Card><p className="text-xs leading-6 text-stone-600"><strong className="text-jade-800">{fa.personalGenerated.dashboardpage_73}</strong>{fa.personalGenerated.dashboardpage_74}</p></Card>
  </>;
}
