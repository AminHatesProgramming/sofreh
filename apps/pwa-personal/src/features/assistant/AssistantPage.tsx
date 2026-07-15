import { fa, formatFa } from "@sofreh/i18n";
import { deterministicAdvice } from '@sofreh/coaching';
import type { Profile } from '@sofreh/core';
import { addNutrients, defaultTargets } from '@sofreh/nutrition';
import { useLiveQuery } from 'dexie-react-hooks';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../../components/Card';
import { PageHeading } from '../../components/PageHeading';
import { db } from '../../db/database';
import { useToday } from '../../hooks/use-today';
import { dayTypeLabels, scheduledDayType } from '../../lib/day-type';
import { formatNumber } from '../../lib/format';
import { useUiStore } from '../../state/ui-store';
const prompts = [fa.personalGenerated.assistantpage_12, fa.personalGenerated.assistantpage_13, fa.personalGenerated.assistantpage_14, fa.personalGenerated.assistantpage_15];
export function AssistantPage({ profile }: {
    profile: Profile;
}) {
    const today = useToday(profile.timezone);
    const entries = useLiveQuery(() => db.foodEntries.where('localDate').equals(today).toArray(), [today]) ?? [];
    const override = useUiStore((state) => state.dayOverrides[today]);
    const dayType = override ?? scheduledDayType();
    const savedTargets = useLiveQuery(() => db.dailyTargets.where('dayType').equals(dayType).sortBy('activeFrom'), [dayType]) ?? [];
    const latest = savedTargets.at(-1);
    const target = latest ? { calories: latest.calories, protein: latest.protein, fat: latest.fat } : defaultTargets[dayType];
    const total = addNutrients(entries.map((entry) => entry.nutrients));
    const cards = deterministicAdvice({ hour: new Date().getHours(), dayType, caloriesConsumed: total.calories, calorieTarget: target.calories, proteinConsumed: total.protein, proteinTarget: target.protein, fiberConsumed: total.fiber, dinnerPending: !entries.some((entry) => entry.mealType === 'dinner') });
    const [question, setQuestion] = useState('');
    const [answer, setAnswer] = useState('');
    const respond = (input = question) => {
        const remainingCalories = target.calories - total.calories;
        const remainingProtein = Math.max(0, target.protein - total.protein);
        if (/شام|چی بخور/.test(input))
            setAnswer(formatFa(fa.personalGenerated.assistantpage_16, [formatNumber(Math.max(0, remainingCalories), true), formatNumber(remainingProtein)]));
        else if (/هدف|چرا/.test(input))
            setAnswer(formatFa(fa.personalGenerated.assistantpage_17, [dayTypeLabels[dayType], formatNumber(target.calories, true), formatNumber(target.protein, true)]));
        else
            setAnswer(formatFa(fa.personalGenerated.assistantpage_18, [formatNumber(total.calories, true), formatNumber(total.protein), formatNumber(Math.max(0, target.protein - total.protein)), cards[0]?.bodyFa ?? '']));
    };
    return <><PageHeading eyebrow={fa.personalGenerated.assistantpage_19} title={fa.personalGenerated.assistantpage_20} description={fa.personalGenerated.assistantpage_21}/>
    <Card title={fa.personalGenerated.assistantpage_22} className="mb-4"><div className="flex flex-wrap gap-2">{prompts.map((prompt) => <button type="button" key={prompt} className="rounded-full border border-jade-100 bg-jade-50 px-3 py-2 text-xs font-bold text-jade-800" onClick={() => { setQuestion(prompt); respond(prompt); }}>{prompt}</button>)}</div><div className="mt-4 flex gap-2"><input className="field" value={question} onChange={(event) => setQuestion(event.target.value)} placeholder={fa.personalGenerated.assistantpage_23} aria-label={fa.personalGenerated.assistantpage_24}/><button type="button" className="btn-primary shrink-0" onClick={() => respond()}>{fa.personalGenerated.assistantpage_25}</button></div>{answer && <div className="mt-4 rounded-2xl bg-jade-50 p-4 text-sm leading-7 text-stone-700" role="status"><p className="mb-1 font-extrabold text-jade-800">{fa.personalGenerated.assistantpage_26}</p>{answer}</div>}</Card>
    <Card title={fa.personalGenerated.assistantpage_27} subtitle={fa.personalGenerated.assistantpage_28} className="mb-4"><div className="grid gap-3 md:grid-cols-3"><Link to="/log" className="btn-secondary text-center">{fa.personalGenerated.assistantpage_29}</Link><Link to="/reports" className="btn-secondary text-center">{fa.personalGenerated.assistantpage_30}</Link><Link to="/reports" className="btn-secondary text-center">{fa.personalGenerated.assistantpage_31}</Link></div></Card>
    <Card title={fa.personalGenerated.assistantpage_32}><ul className="space-y-2 text-xs leading-6 text-stone-600"><li>{fa.personalGenerated.assistantpage_33}</li><li>{fa.personalGenerated.assistantpage_34}</li><li>{fa.personalGenerated.assistantpage_35}</li><li>{fa.personalGenerated.assistantpage_36}</li></ul></Card>
  </>;
}
