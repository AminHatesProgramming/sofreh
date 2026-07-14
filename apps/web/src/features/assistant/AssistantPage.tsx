import { addNutrients, defaultTargets, deterministicAdvice, type Profile } from '@sofreh/shared';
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

const prompts = ['امروز چی کم دارم؟', 'برای شام چی بخورم؟', 'هدف امروز را توضیح بده', 'خلاصهٔ امروز'];

export function AssistantPage({ profile }: { profile: Profile }) {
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
    if (/شام|چی بخور/.test(input)) setAnswer(`برای شام حدود ${formatNumber(Math.max(0, remainingCalories), true)} کالری و ${formatNumber(remainingProtein)} گرم پروتئین تا هدف باقی مانده است. دو گزینهٔ ساده: مرغ یا تخم‌مرغ کنار غذای خانواده با مقدار قابل‌تأیید؛ یا ماست چکیده و یک منبع کربوهیدرات متناسب. این‌ها پیش‌نویس‌اند و بدون تأیید ذخیره نمی‌شوند.`);
    else if (/هدف|چرا/.test(input)) setAnswer(`امروز «${dayTypeLabels[dayType]}» است؛ هدف تأییدشده ${formatNumber(target.calories, true)} کالری و ${formatNumber(target.protein, true)} گرم پروتئین است. تمرین برنامه‌ریزی‌شده در همین هدف لحاظ شده و تخمین کالری تمرین کامل به سهمیهٔ غذا اضافه نمی‌شود.`);
    else setAnswer(`تا این لحظه ${formatNumber(total.calories, true)} کالری و ${formatNumber(total.protein)} گرم پروتئین ثبت شده است. ${formatNumber(Math.max(0, target.protein - total.protein))} گرم پروتئین باقی مانده. ${cards[0]?.bodyFa ?? ''}`);
  };
  return <><PageHeading eyebrow="آفلاین و ساختاریافته" title="دستیار سُفره" description="در این نسخه، پاسخ‌ها با قانون‌های محلی و دادهٔ امروز ساخته می‌شوند. تاریخچه به سرویسی ارسال نمی‌شود." />
    <Card title="از من بپرس" className="mb-4"><div className="flex flex-wrap gap-2">{prompts.map((prompt) => <button type="button" key={prompt} className="rounded-full border border-jade-100 bg-jade-50 px-3 py-2 text-xs font-bold text-jade-800" onClick={() => { setQuestion(prompt); respond(prompt); }}>{prompt}</button>)}</div><div className="mt-4 flex gap-2"><input className="field" value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="مثلاً: امروز چی کم دارم؟" aria-label="پرسش از دستیار" /><button type="button" className="btn-primary shrink-0" onClick={() => respond()}>پرسیدن</button></div>{answer && <div className="mt-4 rounded-2xl bg-jade-50 p-4 text-sm leading-7 text-stone-700" role="status"><p className="mb-1 font-extrabold text-jade-800">پاسخ محلی</p>{answer}</div>}</Card>
    <Card title="اقدام‌های امن" subtitle="هر تغییر داده‌ای ابتدا به‌صورت پیش‌نویس باز می‌شود." className="mb-4"><div className="grid gap-3 md:grid-cols-3"><Link to="/log" className="btn-secondary text-center">ساخت پیش‌نویس غذا</Link><Link to="/reports" className="btn-secondary text-center">نمایش گزارش امروز</Link><Link to="/reports" className="btn-secondary text-center">ثبت وزن</Link></div></Card>
    <Card title="مرزهای دستیار"><ul className="space-y-2 text-xs leading-6 text-stone-600"><li>• مقدار دقیق برای غذای ناشناخته اختراع نمی‌کند.</li><li>• هدف کالری را تغییر نمی‌دهد؛ فقط علت هدف تأییدشده را توضیح می‌دهد.</li><li>• تشخیص پزشکی یا محدودیت شدید پیشنهاد نمی‌کند.</li><li>• وقتی سرویس آنلاین در دسترس نباشد، ثبت دستی همچنان فعال است.</li></ul></Card>
  </>;
}
