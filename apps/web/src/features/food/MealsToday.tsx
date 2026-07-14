import type { FoodEntry } from '@sofreh/shared';
import { Card } from '../../components/Card';
import { db } from '../../db/database';
import { formatNumber } from '../../lib/format';

const mealLabels: Record<FoodEntry['mealType'], string> = {
  breakfast: 'صبحانه', lunch: 'ناهار', dinner: 'شام', snack: 'میان‌وعده', preWorkout: 'پیش از تمرین', postWorkout: 'پس از تمرین',
};

export function MealsToday({ entries }: { entries: FoodEntry[] }) {
  return <Card title="وعده‌های امروز" subtitle={entries.length ? `${entries.length} مورد ثبت‌شده` : 'هنوز غذایی ثبت نشده است.'}>
    {entries.length === 0 ? <div className="rounded-2xl border border-dashed border-jade-200 bg-jade-50/40 p-6 text-center text-sm leading-7 text-stone-600">اولین وعده را همان‌طور که واقعاً خورده‌ای ثبت کن؛ اندازه‌های تخمینی بعداً قابل ویرایش‌اند.</div> : <ul className="divide-y divide-stone-100">{entries.map((entry) => <li key={entry.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"><div className="min-w-0"><div className="flex items-center gap-2"><span className="truncate font-bold">{entry.nameFa}</span><span className="rounded-full bg-cream-200 px-2 py-0.5 text-[10px] text-stone-600">{mealLabels[entry.mealType]}</span></div><p className="mt-1 text-xs text-stone-500">{formatNumber(entry.amount)} {entry.unit} · {formatNumber(entry.nutrients.calories, true)} کالری · {formatNumber(entry.nutrients.protein)} گرم پروتئین · اطمینان {entry.confidence === 'high' ? 'بالا' : entry.confidence === 'medium' ? 'متوسط' : 'پایین'}</p></div><button type="button" className="min-h-11 shrink-0 rounded-xl px-3 text-xs font-bold text-red-700 hover:bg-red-50" onClick={() => void db.foodEntries.delete(entry.id)} aria-label={`حذف ${entry.nameFa}`}>حذف</button></li>)}</ul>}
  </Card>;
}
