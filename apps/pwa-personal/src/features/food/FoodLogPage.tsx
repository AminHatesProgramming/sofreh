import { fa } from "@sofreh/i18n";
import type { Profile } from '@sofreh/core';
import { parseLocalFoodText } from '@sofreh/food-parser';
import { useLiveQuery } from 'dexie-react-hooks';
import { useState } from 'react';
import { Card } from '../../components/Card';
import { PageHeading } from '../../components/PageHeading';
import { db } from '../../db/database';
import { useToday } from '../../hooks/use-today';
import { LabelForm } from './LabelForm';
import { ManualFoodForm } from './ManualFoodForm';
import { MealsToday } from './MealsToday';
type Mode = 'manual' | 'label' | 'text';
export function FoodLogPage({ profile }: {
    profile: Profile;
}) {
    const today = useToday(profile.timezone);
    const [mode, setMode] = useState<Mode>('manual');
    const [text, setText] = useState('');
    const [prefill, setPrefill] = useState('');
    const [message, setMessage] = useState('');
    const entries = useLiveQuery(() => db.foodEntries.where('localDate').equals(today).sortBy('createdAt'), [today]) ?? [];
    const parsed = text.trim() ? parseLocalFoodText(text) : [];
    const saved = () => { setMessage(fa.personalGenerated.foodlogpage_75); window.setTimeout(() => setMessage(''), 2500); };
    return <><PageHeading eyebrow={fa.personalGenerated.foodlogpage_76} title={fa.personalGenerated.bottomnav_4} description={fa.personalGenerated.foodlogpage_77}/>
    <div className="mb-4 grid grid-cols-3 gap-2" role="tablist" aria-label={fa.personalGenerated.foodlogpage_78}>{([['manual', fa.personalGenerated.foodlogpage_79], ['label', fa.personalGenerated.foodlogpage_80], ['text', fa.personalGenerated.foodlogpage_81]] as const).map(([value, label]) => <button key={value} type="button" role="tab" aria-selected={mode === value} className={`min-h-12 rounded-xl text-sm font-bold ${mode === value ? 'bg-jade-700 text-white' : 'surface text-jade-800'}`} onClick={() => setMode(value)}>{label}</button>)}</div>
    <Card className="mb-4">{mode === 'manual' && <ManualFoodForm key={prefill} localDate={today} initialName={prefill} onSaved={saved}/>}{mode === 'label' && <LabelForm localDate={today} onSaved={saved}/>}{mode === 'text' && <div><label><span className="label">{fa.personalGenerated.foodlogpage_82}</span><textarea className="field min-h-28" value={text} onChange={(event) => setText(event.target.value)} placeholder={fa.personalGenerated.foodlogpage_83}/></label><p className="mt-2 text-xs leading-6 text-stone-500">{fa.personalGenerated.foodlogpage_84}</p>{parsed.length > 0 && <div className="mt-4 space-y-2">{parsed.map((item, index) => <article key={`${item.originalText}-${index}`} className="flex items-center justify-between gap-3 rounded-2xl border border-jade-100 bg-jade-50 p-3"><div><p className="font-bold">{item.normalizedNameFa || item.originalText}</p><p className="mt-1 text-xs text-stone-600">{item.quantity} {item.unit}{fa.personalGenerated.foodlogpage_85}{item.parserConfidence === 'low' ? fa.personalGenerated.foodlogpage_86 : fa.personalGenerated.dashboardpage_53}</p></div><button type="button" className="btn-secondary shrink-0 text-xs" onClick={() => { setPrefill(item.normalizedNameFa); setMode('manual'); }}>{fa.personalGenerated.foodlogpage_87}</button></article>)}</div>}</div>}</Card>
    <MealsToday entries={entries}/>{message && <div className="toast" role="status">{message}</div>}
  </>;
}
