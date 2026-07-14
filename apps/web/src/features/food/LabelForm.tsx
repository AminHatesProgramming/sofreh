import { foodEntrySchema, nutritionLabelDraftSchema, nutrientsSchema, scaleNutrients } from '@sofreh/shared';
import { useMemo } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { InputField, SelectField } from '../../components/FormField';
import { db } from '../../db/database';
import { createId, nowIso } from '../../lib/id';
import { formatNumber } from '../../lib/format';

interface LabelValues {
  nameFa: string; mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack'; basis: 'perServing' | 'per100g' | 'perPackage';
  basisAmount: number; consumedAmount: number; calories: number; protein: number; carbohydrates: number; fat: number;
  fiber: number; totalSugar: number; addedOrFreeSugar: number; saturatedFat: number; sodium: number;
}

export function LabelForm({ localDate, onSaved }: { localDate: string; onSaved: () => void }) {
  const { control, register, handleSubmit, reset, formState: { isSubmitting } } = useForm<LabelValues>({ defaultValues: { nameFa: '', mealType: 'snack', basis: 'per100g', basisAmount: 100, consumedAmount: 50, calories: 0, protein: 0, carbohydrates: 0, fat: 0, fiber: 0, totalSugar: 0, addedOrFreeSugar: 0, saturatedFat: 0, sodium: 0 } });
  const watched = useWatch({ control });
  const scaled = useMemo(() => {
    try { return scaleNutrients(nutrientsSchema.parse({ calories: Number(watched.calories ?? 0), protein: Number(watched.protein ?? 0), carbohydrates: Number(watched.carbohydrates ?? 0), fat: Number(watched.fat ?? 0), fiber: Number(watched.fiber ?? 0), totalSugar: Number(watched.totalSugar ?? 0), addedOrFreeSugar: Number(watched.addedOrFreeSugar ?? 0), saturatedFat: Number(watched.saturatedFat ?? 0), sodium: Number(watched.sodium ?? 0) }), Number(watched.consumedAmount ?? 0), Number(watched.basisAmount ?? 1)); } catch { return null; }
  }, [watched]);
  const submit = handleSubmit(async (values) => {
    const timestamp = nowIso();
    const base = nutrientsSchema.parse(values);
    const nutrients = scaleNutrients(base, Number(values.consumedAmount), Number(values.basisAmount));
    await db.transaction('rw', db.foodEntries, db.nutritionLabelDrafts, async () => {
      await db.nutritionLabelDrafts.add(nutritionLabelDraftSchema.parse({ id: createId('label'), createdAt: timestamp, updatedAt: timestamp, basis: values.basis, basisAmount: Number(values.basisAmount), consumedAmount: Number(values.consumedAmount), consumedUnit: values.basis === 'per100g' ? 'g' : values.basis === 'perPackage' ? 'package' : 'serving', nutrients: base, uncertainFields: [], confirmed: true }));
      await db.foodEntries.add(foodEntrySchema.parse({ id: createId('entry'), createdAt: timestamp, updatedAt: timestamp, localDate, mealType: values.mealType, nameFa: values.nameFa, amount: Number(values.consumedAmount), unit: values.basis === 'per100g' ? 'گرم' : values.basis === 'perPackage' ? 'بسته' : 'وعده', nutrients, confidence: 'high', source: 'label', assumptionsFa: [], notes: 'محاسبه‌شده از برچسب تأییدشده' }));
    });
    reset(); onSaved();
  });
  return <form onSubmit={submit} className="space-y-5"><div className="grid gap-4 md:grid-cols-2"><InputField label="نام محصول" {...register('nameFa', { required: true })} /><SelectField label="وعده" {...register('mealType')}><option value="breakfast">صبحانه</option><option value="lunch">ناهار</option><option value="dinner">شام</option><option value="snack">میان‌وعده</option></SelectField><SelectField label="اطلاعات برچسب بر اساس" {...register('basis')}><option value="perServing">هر سروینگ</option><option value="per100g">هر ۱۰۰ گرم</option><option value="perPackage">کل بسته</option></SelectField><InputField label="مقدار مبنا" type="number" min="0.01" step="0.01" {...register('basisAmount', { valueAsNumber: true, min: 0.01 })} /><InputField label="مقدار مصرف‌شده" type="number" min="0.01" step="0.01" {...register('consumedAmount', { valueAsNumber: true, min: 0.01 })} /></div><fieldset><legend className="mb-3 font-extrabold text-jade-800">اعداد روی برچسب برای مقدار مبنا</legend><div className="grid grid-cols-2 gap-3 md:grid-cols-4">{([['calories','کالری'],['protein','پروتئین'],['carbohydrates','کربوهیدرات'],['fat','چربی'],['fiber','فیبر'],['totalSugar','قند کل'],['addedOrFreeSugar','قند افزوده'],['saturatedFat','چربی اشباع'],['sodium','سدیم (mg)']] as const).map(([name,label]) => <InputField key={name} label={label} type="number" min="0" step="0.1" {...register(name, { valueAsNumber: true, min: 0 })} />)}</div></fieldset>{scaled && <div className="rounded-2xl bg-jade-50 p-4" role="status"><p className="text-xs font-bold text-jade-700">نتیجهٔ مقدار مصرف‌شده</p><p className="mt-2 text-lg font-black text-jade-900">{formatNumber(scaled.calories)} کالری · {formatNumber(scaled.protein)} گرم پروتئین</p><p className="mt-1 text-xs text-stone-600">پیش از ذخیره، مقدار مبنا و مصرف را دوباره بررسی کن.</p></div>}<button type="submit" disabled={isSubmitting} className="btn-primary w-full">ثبت مقدار تأییدشده</button></form>;
}
