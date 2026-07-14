import { addNutrients, defaultTargets, deterministicAdvice, gradeProtein, type Profile } from '@sofreh/shared';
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

export function DashboardPage({ profile }: { profile: Profile }) {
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
    <header className="mb-5 flex items-start justify-between gap-4"><div><p className="eyebrow">امروز · {dateFa.format(new Date())}</p><h1 className="mt-1 text-3xl font-black text-jade-800">سلام، آماده‌ای؟</h1><p className="mt-2 text-sm text-stone-600">{dayTypeLabels[dayType]} · هدف امروز قابل ویرایش است</p></div><img src="/sofreh/brand/sofreh-symbol.svg" alt="" className="h-16 w-16 rounded-2xl" /></header>

    <Card className="mb-4" title="نوع روز" subtitle="انتخاب دستی بر تشخیص برنامه یا Amino اولویت دارد."><div className="grid grid-cols-3 gap-2" role="group" aria-label="نوع روز">{(['rest','mainWorkout','optionalWorkout'] as const).map((type) => <button key={type} type="button" onClick={() => setOverride(today, type)} className={`min-h-12 rounded-xl px-2 text-xs font-bold ${dayType === type ? 'bg-jade-700 text-white' : 'bg-cream-200 text-stone-700'}`} aria-pressed={dayType === type}>{dayTypeLabels[type]}</button>)}</div></Card>

    <section className="mb-4 grid gap-4 md:grid-cols-2"><Card><MetricRing value={total.calories} target={target.calories} label="کالری" unit="کیلوکالری" /><div className="mt-2 rounded-xl bg-cream-200 p-3 text-center text-sm"><strong>{formatNumber(Math.abs(remainingCalories), true)}</strong> کالری {remainingCalories >= 0 ? 'باقی مانده' : 'بیشتر از هدف ثبت شده'}</div></Card><Card><MetricRing value={total.protein} target={target.protein} label="پروتئین" unit="گرم" color="#c49a3a" /><div className="mt-2 rounded-xl bg-cream-200 p-3 text-center text-sm"><strong>{formatNumber(remainingProtein)}</strong> گرم باقی مانده · {gradeProtein(total.protein, target.protein)}</div></Card></section>

    <Card title="راهنمای امروز" subtitle="قانون‌های محلی؛ بدون ارسال تاریخچه" className="mb-4"><div className="grid gap-3 md:grid-cols-3">{advice.map((card) => <article key={card.id} className="rounded-2xl border border-jade-100 bg-jade-50/60 p-4"><div className="mb-2 flex items-center justify-between gap-2"><h3 className="font-extrabold text-jade-800">{card.titleFa}</h3><span className="text-[10px] text-stone-500">اطمینان {card.confidence === 'high' ? 'بالا' : 'متوسط'}</span></div><p className="text-xs leading-6 text-stone-700">{card.bodyFa}</p><details className="mt-2 text-xs text-jade-700"><summary className="cursor-pointer font-bold">چرا این را می‌بینم؟</summary><p className="mt-2 leading-6">{card.whyFa}</p></details></article>)}</div></Card>

    <Card title="ثبت سریع فارسی" subtitle="در فاز آفلاین، متن محلی تشخیص داده می‌شود و قبل از ذخیره باید مقدار غذایی را تأیید کنی." className="mb-4"><Link to="/log" className="flex min-h-14 items-center justify-between rounded-2xl border border-jade-100 bg-white px-4 text-sm text-stone-500"><span>مثلاً: دو کفگیر برنج و یک تکه مرغ خوردم</span><span className="font-black text-jade-700">＋</span></Link></Card>

    <div className="mb-4"><MealsToday entries={entries} /></div>

    <section className="mb-4 grid gap-4 md:grid-cols-2"><Card title="مواد مغذی دیگر"><details><summary className="cursor-pointer text-sm font-bold text-jade-700">نمایش جزئیات امروز</summary><dl className="mt-4 grid grid-cols-2 gap-3 text-sm">{[['کربوهیدرات',total.carbohydrates,'گرم'],['چربی',total.fat,'گرم'],['فیبر',total.fiber,'گرم'],['قند کل',total.totalSugar,'گرم'],['چربی اشباع',total.saturatedFat,'گرم'],['سدیم',total.sodium,'میلی‌گرم']].map(([label,value,unit]) => <div key={String(label)} className="rounded-xl bg-cream-200 p-3"><dt className="text-xs text-stone-500">{label}</dt><dd className="mt-1 font-black">{formatNumber(Number(value))} {unit}</dd></div>)}</dl></details></Card><Card title="روند وزن" action={<Link className="text-xs font-bold text-jade-700" to="/reports">ثبت وزن</Link>}><p className="text-2xl font-black text-jade-800">{weightLogs[0] ? `${formatNumber(weightLogs[0].weightKg)} کیلوگرم` : 'هنوز داده‌ای نیست'}</p>{weightLogs.length > 1 && <p className="mt-2 text-xs text-stone-500">تغییر نسبت به ثبت قبل: {formatNumber(weightLogs[0]!.weightKg - weightLogs[1]!.weightKg)} کیلوگرم؛ برای نتیجه‌گیری به چند ثبت نیاز است.</p>}<p className="mt-3 text-xs leading-6 text-stone-500">وزن‌کشی پیشنهادی: صبح، پس از سرویس بهداشتی و پیش از خوردن یا نوشیدن.</p></Card></section>

    <Card><p className="text-xs leading-6 text-stone-600"><strong className="text-jade-800">یادآوری ایمنی:</strong> سُفره ابزار پزشکی نیست و اعداد کالری و اندازه‌های خانگی تخمین‌اند. کاهش تدریجی و پروتئین کافی می‌توانند به حفظ عضله کمک کنند، اما هیچ برنامه‌ای وضعیت پوست را تضمین نمی‌کند.</p></Card>
  </>;
}
