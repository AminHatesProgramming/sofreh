import { addNutrients, ewma, weeklyMedians, type Profile } from '@sofreh/shared';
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
  return (Date.now() - new Date(`${localDate}T12:00:00`).getTime()) / 86_400_000;
}

export function ReportsPage({ profile }: { profile: Profile }) {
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
  return <><PageHeading eyebrow="بدون اغراق در دقت" title="گزارش‌ها" description="روندها با چند نقطه معنا پیدا می‌کنند. عدد خام و روند هموار کنار هم نمایش داده می‌شوند." />
    <section className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4"><div className="surface p-4"><p className="text-xs text-stone-500">میانگین کالری</p><p className="mt-1 text-xl font-black text-jade-800">{formatNumber(averages.calories, true)}</p><p className="text-[10px] text-stone-500">در {formatNumber(daysLogged, true)} روز ثبت‌شده</p></div><div className="surface p-4"><p className="text-xs text-stone-500">میانگین پروتئین</p><p className="mt-1 text-xl font-black text-jade-800">{formatNumber(averages.protein)} g</p></div><div className="surface p-4"><p className="text-xs text-stone-500">ثبت با اطمینان بالا</p><p className="mt-1 text-xl font-black text-jade-800">{formatNumber(recent.length ? highConfidence / recent.length * 100 : 0, true)}٪</p></div><div className="surface p-4"><p className="text-xs text-stone-500">وزن‌کشی‌ها</p><p className="mt-1 text-xl font-black text-jade-800">{formatNumber(weights.length, true)}</p></div></section>
    <Card title="روند وزن" subtitle="سبز: وزن خام · طلایی: EWMA توصیفی؛ برای تصمیم به شواهد بیشتری نیاز است." className="mb-4"><div className="h-64" role="img" aria-label="نمودار وزن خام و روند هموار">{chartData.length ? <ResponsiveContainer width="100%" height="100%"><LineChart data={chartData} margin={{ top: 10, right: 8, left: 8, bottom: 0 }}><CartesianGrid strokeDasharray="3 3" stroke="#e8e1d5" /><XAxis dataKey="date" tick={{ fontSize: 10 }} /><YAxis domain={['dataMin - 1', 'dataMax + 1']} tick={{ fontSize: 10 }} width={38} /><Tooltip /><Line type="monotone" dataKey="raw" name="وزن خام" stroke="#197254" strokeWidth={2} dot /><Line type="monotone" dataKey="smooth" name="روند هموار" stroke="#b68a32" strokeWidth={3} dot={false} /></LineChart></ResponsiveContainer> : <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-jade-200 text-sm text-stone-500">با ثبت وزن، نمودار اینجا ساخته می‌شود.</div>}</div>{medians.length > 0 && <p className="mt-3 text-xs text-stone-500">آخرین میانهٔ هفتگی: {formatNumber(medians.at(-1)?.medianKg ?? 0)} کیلوگرم. یک میانه به‌تنهایی مبنای تغییر کالری نیست.</p>}</Card>
    <Card title="ثبت وزن" subtitle="ترجیحاً همان ترازو، صبح، پس از سرویس و پیش از خوردن یا نوشیدن" className="mb-4"><WeightForm profile={profile} localDate={today} onSaved={() => { setMessage('وزن ثبت شد؛ هنوز از یک نقطه نتیجه‌گیری نمی‌کنیم.'); window.setTimeout(() => setMessage(''), 2800); }} /></Card>
    <Card title="مرور هفتگی پایه"><div className="grid gap-3 md:grid-cols-2"><div className="rounded-2xl bg-jade-50 p-4"><p className="text-sm font-extrabold text-jade-800">یک عادت موفق</p><p className="mt-2 text-xs leading-6 text-stone-600">{daysLogged >= 5 ? 'در بیشتر روزهای هفته ثبت انجام شده؛ پیوستگی داده برای دیدن روند مفید است.' : 'هر وعده‌ای که همان روز ثبت شود، تصویر هفته را واقعی‌تر می‌کند.'}</p></div><div className="rounded-2xl bg-cream-200 p-4"><p className="text-sm font-extrabold text-jade-800">اولویت هفتهٔ بعد</p><p className="mt-2 text-xs leading-6 text-stone-600">{averages.protein < 130 ? 'یک منبع پروتئین قابل‌دسترس را در وعدهٔ اصلی ثابت‌تر کن.' : 'شرایط وزن‌کشی‌ها را مشابه نگه دار و ثبت غذا را ادامه بده.'}</p></div></div><p className="mt-3 text-xs leading-6 text-stone-500">کالیبراسیون هدف تا حداقل ۱۴ روز ثبت با ۶ وزن، یا ۳ چک‌این رسمی فعال نمی‌شود؛ پیشنهاد هم همیشه نیازمند تأیید است.</p></Card>
    {message && <div className="toast" role="status">{message}</div>}
  </>;
}
