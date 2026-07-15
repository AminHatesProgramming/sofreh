import { fa } from "@sofreh/i18n";
import { ewma, weeklyMedians } from '@sofreh/coaching';
import type { Profile } from '@sofreh/core';
import { addNutrients } from '@sofreh/nutrition';
import { useLiveQuery } from 'dexie-react-hooks';
import { useMemo, useState } from 'react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card } from '../../components/Card';
import { PageHeading } from '../../components/PageHeading';
import { db } from '../../db/database';
import { useToday } from '../../hooks/use-today';
import { formatNumber } from '../../lib/format';
import { WeightForm } from './WeightForm';
function daysAgo(localDate: string): number {
    return (Date.now() - new Date(`${localDate}T12:00:00`).getTime()) / 86400000;
}
export function ReportsPage({ profile }: {
    profile: Profile;
}) {
    const today = useToday(profile.timezone);
    const [message, setMessage] = useState('');
    const entries = useLiveQuery(() => db.foodEntries.toArray(), []) ?? [];
    const queriedWeights = useLiveQuery(() => db.weightLogs.orderBy('localDate').toArray(), []);
    const weights = useMemo(() => queriedWeights ?? [], [queriedWeights]);
    const recent = entries.filter((entry) => daysAgo(entry.localDate) < 7 && daysAgo(entry.localDate) >= 0);
    const daysLogged = new Set(recent.map((entry) => entry.localDate)).size;
    const totals = addNutrients(recent.map((entry) => entry.nutrients));
    const averages = { calories: daysLogged ? totals.calories / daysLogged : 0, protein: daysLogged ? totals.protein / daysLogged : 0 };
    const chartData = useMemo(() => {
        const smooth = ewma(weights.map((entry) => entry.weightKg));
        return weights.map((entry, index) => ({ date: entry.localDate.slice(5), raw: entry.weightKg, smooth: smooth[index] }));
    }, [weights]);
    const medians = weeklyMedians(weights);
    const highConfidence = recent.filter((entry) => entry.confidence === 'high').length;
    return <><PageHeading eyebrow={fa.personalGenerated.reportspage_248} title={fa.personalGenerated.reportspage_249} description={fa.personalGenerated.reportspage_250}/>
<section className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4"><div className="surface p-4"><p className="text-xs text-stone-500">{fa.personalGenerated.reportspage_251}</p><p className="mt-1 text-xl font-black text-jade-800">{formatNumber(averages.calories, true)}</p><p className="text-[10px] text-stone-500">{fa.personalGenerated.reportspage_252}{formatNumber(daysLogged, true)}{fa.personalGenerated.reportspage_253}</p></div><div className="surface p-4"><p className="text-xs text-stone-500">{fa.personalGenerated.reportspage_254}</p><p className="mt-1 text-xl font-black text-jade-800">{formatNumber(averages.protein)} {fa.common.gram}</p></div><div className="surface p-4"><p className="text-xs text-stone-500">{fa.personalGenerated.reportspage_255}</p><p className="mt-1 text-xl font-black text-jade-800">{formatNumber(recent.length ? highConfidence / recent.length * 100 : 0, true)}{fa.personalGenerated.reportspage_256}</p></div><div className="surface p-4"><p className="text-xs text-stone-500">{fa.personalGenerated.reportspage_257}</p><p className="mt-1 text-xl font-black text-jade-800">{formatNumber(weights.length, true)}</p></div></section>
    <Card title={fa.personalGenerated.dashboardpage_67} subtitle={fa.personalGenerated.reportspage_258} className="mb-4"><div className="h-64" role="img" aria-label={fa.personalGenerated.reportspage_259}>{chartData.length ? <ResponsiveContainer width="100%" height="100%"><LineChart data={chartData} margin={{ top: 10, right: 8, left: 8, bottom: 0 }}><CartesianGrid strokeDasharray="3 3" stroke="#e8e1d5"/><XAxis dataKey="date" tick={{ fontSize: 10 }}/><YAxis domain={['dataMin - 1', 'dataMax + 1']} tick={{ fontSize: 10 }} width={38}/><Tooltip /><Line type="monotone" dataKey="raw" name={fa.personalGenerated.reportspage_260} stroke="#197254" strokeWidth={2} dot/><Line type="monotone" dataKey="smooth" name={fa.personalGenerated.reportspage_261} stroke="#b68a32" strokeWidth={3} dot={false}/></LineChart></ResponsiveContainer> : <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-jade-200 text-sm text-stone-500">{fa.personalGenerated.reportspage_262}</div>}</div>{medians.length > 0 && <p className="mt-3 text-xs text-stone-500">{fa.personalGenerated.reportspage_263}{formatNumber(medians.at(-1)?.medianKg ?? 0)}{fa.personalGenerated.reportspage_264}</p>}</Card>
    <Card title={fa.personalGenerated.assistantpage_31} subtitle={fa.personalGenerated.reportspage_265} className="mb-4"><WeightForm profile={profile} localDate={today} onSaved={() => { setMessage(fa.personalGenerated.reportspage_266); window.setTimeout(() => setMessage(''), 2800); }}/></Card>
    <Card title={fa.personalGenerated.reportspage_267}><div className="grid gap-3 md:grid-cols-2"><div className="rounded-2xl bg-jade-50 p-4"><p className="text-sm font-extrabold text-jade-800">{fa.personalGenerated.reportspage_268}</p><p className="mt-2 text-xs leading-6 text-stone-600">{daysLogged >= 5 ? fa.personalGenerated.reportspage_269 : fa.personalGenerated.reportspage_270}</p></div><div className="rounded-2xl bg-cream-200 p-4"><p className="text-sm font-extrabold text-jade-800">{fa.personalGenerated.reportspage_271}</p><p className="mt-2 text-xs leading-6 text-stone-600">{averages.protein < 130 ? fa.personalGenerated.reportspage_272 : fa.personalGenerated.reportspage_273}</p></div></div><p className="mt-3 text-xs leading-6 text-stone-500">{fa.personalGenerated.reportspage_274}</p></Card>
    {message && <div className="toast" role="status">{message}</div>}
  </>;
}
