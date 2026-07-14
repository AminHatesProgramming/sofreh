import { parseLocalFoodText, type Profile } from '@sofreh/shared';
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

export function FoodLogPage({ profile }: { profile: Profile }) {
  const today = useToday(profile.timezone);
  const [mode, setMode] = useState<Mode>('manual');
  const [text, setText] = useState('');
  const [prefill, setPrefill] = useState('');
  const [message, setMessage] = useState('');
  const entries = useLiveQuery(() => db.foodEntries.where('localDate').equals(today).sortBy('createdAt'), [today]) ?? [];
  const parsed = text.trim() ? parseLocalFoodText(text) : [];
  const saved = () => { setMessage('غذا روی همین دستگاه ذخیره شد.'); window.setTimeout(() => setMessage(''), 2500); };
  return <><PageHeading eyebrow="دفتر خصوصی امروز" title="ثبت غذا" description="ثبت دستی همیشه آفلاین کار می‌کند. اگر مقدار دقیق نیست، سطح اطمینان و فرض را صادقانه نگه دار." />
    <div className="mb-4 grid grid-cols-3 gap-2" role="tablist" aria-label="روش ثبت">{([['manual','ثبت دستی'],['label','محاسبهٔ برچسب'],['text','متن فارسی']] as const).map(([value,label]) => <button key={value} type="button" role="tab" aria-selected={mode === value} className={`min-h-12 rounded-xl text-sm font-bold ${mode === value ? 'bg-jade-700 text-white' : 'surface text-jade-800'}`} onClick={() => setMode(value)}>{label}</button>)}</div>
    <Card className="mb-4">{mode === 'manual' && <ManualFoodForm key={prefill} localDate={today} initialName={prefill} onSaved={saved} />}{mode === 'label' && <LabelForm localDate={today} onSaved={saved} />}{mode === 'text' && <div><label><span className="label">غذایت را به فارسی بنویس</span><textarea className="field min-h-28" value={text} onChange={(event) => setText(event.target.value)} placeholder="دو کفگیر برنج و یک تکه مرغ خوردم" /></label><p className="mt-2 text-xs leading-6 text-stone-500">تشخیص محلی فقط نام، تعداد و واحد را پیش‌نویس می‌کند؛ ارزش غذایی حدس زده و ذخیره نمی‌شود.</p>{parsed.length > 0 && <div className="mt-4 space-y-2">{parsed.map((item, index) => <article key={`${item.originalText}-${index}`} className="flex items-center justify-between gap-3 rounded-2xl border border-jade-100 bg-jade-50 p-3"><div><p className="font-bold">{item.normalizedNameFa || item.originalText}</p><p className="mt-1 text-xs text-stone-600">{item.quantity} {item.unit} · نیازمند تأیید · اطمینان {item.parserConfidence === 'low' ? 'پایین' : 'متوسط'}</p></div><button type="button" className="btn-secondary shrink-0 text-xs" onClick={() => { setPrefill(item.normalizedNameFa); setMode('manual'); }}>تکمیل دستی</button></article>)}</div>}</div>}</Card>
    <MealsToday entries={entries} />{message && <div className="toast" role="status">{message}</div>}
  </>;
}
