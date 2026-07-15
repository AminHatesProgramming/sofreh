import { fa, formatFa } from "@sofreh/i18n";
import type { FoodEntry } from '@sofreh/nutrition';
import { Card } from '../../components/Card';
import { db } from '../../db/database';
import { formatNumber } from '../../lib/format';
const mealLabels: Record<FoodEntry['mealType'], string> = {
    breakfast: fa.personalGenerated.labelform_92, lunch: fa.personalGenerated.labelform_93, dinner: fa.personalGenerated.labelform_94, snack: fa.personalGenerated.labelform_95, preWorkout: fa.personalGenerated.manualfoodform_115, postWorkout: fa.personalGenerated.manualfoodform_116,
};
export function MealsToday({ entries }: {
    entries: FoodEntry[];
}) {
    return <Card title={fa.personalGenerated.mealstoday_136} subtitle={entries.length ? formatFa(fa.personalGenerated.mealstoday_137, [entries.length]) : fa.personalGenerated.mealstoday_138}>
    {entries.length === 0 ? <div className="rounded-2xl border border-dashed border-jade-200 bg-jade-50/40 p-6 text-center text-sm leading-7 text-stone-600">{fa.personalGenerated.mealstoday_139}</div> : <ul className="divide-y divide-stone-100">{entries.map((entry) => <li key={entry.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"><div className="min-w-0"><div className="flex items-center gap-2"><span className="truncate font-bold">{entry.nameFa}</span><span className="rounded-full bg-cream-200 px-2 py-0.5 text-[10px] text-stone-600">{mealLabels[entry.mealType]}</span></div><p className="mt-1 text-xs text-stone-500">{formatNumber(entry.amount)} {entry.unit} · {formatNumber(entry.nutrients.calories, true)}{fa.personalGenerated.labelform_106}{formatNumber(entry.nutrients.protein)}{fa.personalGenerated.mealstoday_140}{entry.confidence === 'high' ? fa.personalGenerated.dashboardpage_52 : entry.confidence === 'medium' ? fa.personalGenerated.dashboardpage_53 : fa.personalGenerated.foodlogpage_86}</p></div><button type="button" className="min-h-11 shrink-0 rounded-xl px-3 text-xs font-bold text-red-700 hover:bg-red-50" onClick={() => void db.foodEntries.delete(entry.id)} aria-label={formatFa(fa.personalGenerated.mealstoday_141, [entry.nameFa])}>{fa.personalGenerated.mealstoday_142}</button></li>)}</ul>}
  </Card>;
}
