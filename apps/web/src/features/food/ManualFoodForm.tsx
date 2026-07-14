import { customFoodSchema, foodEntrySchema, nutrientsSchema } from '@sofreh/shared';
import { useForm } from 'react-hook-form';
import { InputField, SelectField, TextareaField } from '../../components/FormField';
import { db } from '../../db/database';
import { createId, nowIso } from '../../lib/id';

interface FormValues {
  nameFa: string; mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'preWorkout' | 'postWorkout';
  amount: number; unit: string; grams: string; calories: number; protein: number; carbohydrates: number; fat: number;
  fiber: number; totalSugar: number; saturatedFat: number; sodium: number; confidence: 'high' | 'medium' | 'low'; notes: string; saveAsCustom: boolean;
}

export function ManualFoodForm({ localDate, initialName = '', onSaved }: { localDate: string; initialName?: string; onSaved: () => void }) {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormValues>({ defaultValues: {
    nameFa: initialName, mealType: 'lunch', amount: 1, unit: 'وعده', grams: '', calories: 0, protein: 0, carbohydrates: 0,
    fat: 0, fiber: 0, totalSugar: 0, saturatedFat: 0, sodium: 0, confidence: 'high', notes: '', saveAsCustom: false,
  } });

  const submit = handleSubmit(async (values) => {
    const timestamp = nowIso();
    const nutrients = nutrientsSchema.parse({ calories: Number(values.calories), protein: Number(values.protein), carbohydrates: Number(values.carbohydrates), fat: Number(values.fat), fiber: Number(values.fiber), totalSugar: Number(values.totalSugar), saturatedFat: Number(values.saturatedFat), sodium: Number(values.sodium) });
    const customId = values.saveAsCustom ? createId('food') : undefined;
    await db.transaction('rw', db.foodEntries, db.customFoods, async () => {
      if (values.saveAsCustom && customId) await db.customFoods.add(customFoodSchema.parse({ id: customId, createdAt: timestamp, updatedAt: timestamp, nameFa: values.nameFa, servingAmount: Number(values.amount), servingUnit: values.unit === 'گرم' ? 'g' : values.unit === 'میلی‌لیتر' ? 'ml' : 'serving', nutrients }));
      await db.foodEntries.add(foodEntrySchema.parse({
        id: createId('entry'), createdAt: timestamp, updatedAt: timestamp, localDate, mealType: values.mealType,
        ...(customId ? { foodId: customId } : {}), nameFa: values.nameFa, amount: Number(values.amount), unit: values.unit,
        ...(values.grams.trim() ? { grams: Number(values.grams) } : {}), nutrients, confidence: values.confidence,
        source: values.saveAsCustom ? 'custom' : 'manual', assumptionsFa: values.confidence === 'high' ? [] : ['مقدار با اندازه‌گیری دقیق تأیید نشده است.'], notes: values.notes,
      }));
    });
    reset(); onSaved();
  });

  return <form onSubmit={submit} className="space-y-5">
    <div className="grid gap-4 md:grid-cols-2"><InputField label="نام غذا" placeholder="مثلاً برنج پخته" {...register('nameFa', { required: true, maxLength: 200 })} error={errors.nameFa ? 'نام غذا را وارد کن.' : undefined} /><SelectField label="وعده" {...register('mealType')}><option value="breakfast">صبحانه</option><option value="lunch">ناهار</option><option value="dinner">شام</option><option value="snack">میان‌وعده</option><option value="preWorkout">پیش از تمرین</option><option value="postWorkout">پس از تمرین</option></SelectField><InputField label="مقدار" type="number" min="0.01" step="0.01" {...register('amount', { valueAsNumber: true, min: 0.01, required: true })} /><SelectField label="واحد" {...register('unit')}><option>وعده</option><option>گرم</option><option>عدد</option><option>کفگیر</option><option>کف دست</option><option>مشت</option><option>لیوان</option><option>قاشق غذاخوری</option><option>تکه</option></SelectField><InputField label="گرم تخمینی، اختیاری" type="number" step="0.1" {...register('grams')} /><SelectField label="اطمینان به مقدار" {...register('confidence')}><option value="high">بالا — برچسب یا وزن‌شده</option><option value="medium">متوسط — اندازهٔ خانگی آشنا</option><option value="low">پایین — تخمین تقریبی</option></SelectField></div>
    <fieldset><legend className="mb-3 font-extrabold text-jade-800">ارزش غذایی همین مقدار</legend><div className="grid grid-cols-2 gap-3 md:grid-cols-4"><InputField label="کالری" type="number" min="0" step="0.1" {...register('calories', { valueAsNumber: true, min: 0, required: true })} /><InputField label="پروتئین (گرم)" type="number" min="0" step="0.1" {...register('protein', { valueAsNumber: true, min: 0, required: true })} /><InputField label="کربوهیدرات" type="number" min="0" step="0.1" {...register('carbohydrates', { valueAsNumber: true, min: 0 })} /><InputField label="چربی" type="number" min="0" step="0.1" {...register('fat', { valueAsNumber: true, min: 0 })} /><InputField label="فیبر" type="number" min="0" step="0.1" {...register('fiber', { valueAsNumber: true, min: 0 })} /><InputField label="قند کل" type="number" min="0" step="0.1" {...register('totalSugar', { valueAsNumber: true, min: 0 })} /><InputField label="چربی اشباع" type="number" min="0" step="0.1" {...register('saturatedFat', { valueAsNumber: true, min: 0 })} /><InputField label="سدیم (mg)" type="number" min="0" step="0.1" {...register('sodium', { valueAsNumber: true, min: 0 })} /></div></fieldset>
    <TextareaField label="یادداشت، اختیاری" {...register('notes')} />
    <label className="flex min-h-12 items-center gap-3 rounded-xl bg-cream-200 px-4"><input type="checkbox" className="h-5 w-5 accent-jade-700" {...register('saveAsCustom')} /><span className="text-sm font-semibold">برای ثبت‌های بعدی به‌عنوان غذای شخصی ذخیره شود</span></label>
    <button type="submit" disabled={isSubmitting} className="btn-primary w-full disabled:opacity-50">{isSubmitting ? 'در حال ذخیره…' : 'ثبت غذا'}</button>
  </form>;
}
