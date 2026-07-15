import { fa } from "@sofreh/i18n";
import { nutrientsSchema } from '@sofreh/core';
import { customFoodSchema, foodEntrySchema } from '@sofreh/nutrition';
import { useForm } from 'react-hook-form';
import { InputField, SelectField, TextareaField } from '../../components/FormField';
import { db } from '../../db/database';
import { createId, nowIso } from '../../lib/id';
interface FormValues {
    nameFa: string;
    mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'preWorkout' | 'postWorkout';
    amount: number;
    unit: string;
    grams: string;
    calories: number;
    protein: number;
    carbohydrates: number;
    fat: number;
    fiber: number;
    totalSugar: number;
    saturatedFat: number;
    sodium: number;
    confidence: 'high' | 'medium' | 'low';
    notes: string;
    saveAsCustom: boolean;
}
export function ManualFoodForm({ localDate, initialName = '', onSaved }: {
    localDate: string;
    initialName?: string;
    onSaved: () => void;
}) {
    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormValues>({ defaultValues: {
            nameFa: initialName, mealType: 'lunch', amount: 1, unit: fa.personalGenerated.labelform_89, grams: '', calories: 0, protein: 0, carbohydrates: 0,
            fat: 0, fiber: 0, totalSugar: 0, saturatedFat: 0, sodium: 0, confidence: 'high', notes: '', saveAsCustom: false,
        } });
    const submit = handleSubmit(async (values) => {
        const timestamp = nowIso();
        const nutrients = nutrientsSchema.parse({ calories: Number(values.calories), protein: Number(values.protein), carbohydrates: Number(values.carbohydrates), fat: Number(values.fat), fiber: Number(values.fiber), totalSugar: Number(values.totalSugar), saturatedFat: Number(values.saturatedFat), sodium: Number(values.sodium) });
        const customId = values.saveAsCustom ? createId('food') : undefined;
        await db.transaction('rw', db.foodEntries, db.customFoods, async () => {
            if (values.saveAsCustom && customId)
                await db.customFoods.add(customFoodSchema.parse({ id: customId, createdAt: timestamp, updatedAt: timestamp, nameFa: values.nameFa, servingAmount: Number(values.amount), servingUnit: values.unit === fa.personalGenerated.dashboardpage_47 ? 'g' : values.unit === fa.personalGenerated.manualfoodform_110 ? 'ml' : 'serving', nutrients }));
            await db.foodEntries.add(foodEntrySchema.parse({
                id: createId('entry'), createdAt: timestamp, updatedAt: timestamp, localDate, mealType: values.mealType,
                ...(customId ? { foodId: customId } : {}), nameFa: values.nameFa, amount: Number(values.amount), unit: values.unit,
                ...(values.grams.trim() ? { grams: Number(values.grams) } : {}), nutrients, confidence: values.confidence,
                source: values.saveAsCustom ? 'custom' : 'manual', assumptionsFa: values.confidence === 'high' ? [] : [fa.personalGenerated.manualfoodform_111], notes: values.notes,
            }));
        });
        reset();
        onSaved();
    });
    return <form onSubmit={submit} className="space-y-5">
    <div className="grid gap-4 md:grid-cols-2"><InputField label={fa.personalGenerated.manualfoodform_112} placeholder={fa.personalGenerated.manualfoodform_113} {...register('nameFa', { required: true, maxLength: 200 })} error={errors.nameFa ? fa.personalGenerated.manualfoodform_114 : undefined}/><SelectField label={fa.personalGenerated.labelform_89} {...register('mealType')}><option value="breakfast">{fa.personalGenerated.labelform_92}</option><option value="lunch">{fa.personalGenerated.labelform_93}</option><option value="dinner">{fa.personalGenerated.labelform_94}</option><option value="snack">{fa.personalGenerated.labelform_95}</option><option value="preWorkout">{fa.personalGenerated.manualfoodform_115}</option><option value="postWorkout">{fa.personalGenerated.manualfoodform_116}</option></SelectField><InputField label={fa.personalGenerated.manualfoodform_117} type="number" min="0.01" step="0.01" {...register('amount', { valueAsNumber: true, min: 0.01, required: true })}/><SelectField label={fa.personalGenerated.manualfoodform_118} {...register('unit')}><option>{fa.personalGenerated.labelform_89}</option><option>{fa.personalGenerated.dashboardpage_47}</option><option>{fa.personalGenerated.manualfoodform_119}</option><option>{fa.personalGenerated.manualfoodform_120}</option><option>{fa.personalGenerated.manualfoodform_121}</option><option>{fa.personalGenerated.manualfoodform_122}</option><option>{fa.personalGenerated.manualfoodform_123}</option><option>{fa.personalGenerated.manualfoodform_124}</option><option>{fa.personalGenerated.manualfoodform_125}</option></SelectField><InputField label={fa.personalGenerated.manualfoodform_126} type="number" step="0.1" {...register('grams')}/><SelectField label={fa.personalGenerated.manualfoodform_127} {...register('confidence')}><option value="high">{fa.personalGenerated.manualfoodform_128}</option><option value="medium">{fa.personalGenerated.manualfoodform_129}</option><option value="low">{fa.personalGenerated.manualfoodform_130}</option></SelectField></div>
    <fieldset><legend className="mb-3 font-extrabold text-jade-800">{fa.personalGenerated.manualfoodform_131}</legend><div className="grid grid-cols-2 gap-3 md:grid-cols-4"><InputField label={fa.personalGenerated.dashboardpage_42} type="number" min="0" step="0.1" {...register('calories', { valueAsNumber: true, min: 0, required: true })}/><InputField label={fa.personalGenerated.manualfoodform_132} type="number" min="0" step="0.1" {...register('protein', { valueAsNumber: true, min: 0, required: true })}/><InputField label={fa.personalGenerated.dashboardpage_60} type="number" min="0" step="0.1" {...register('carbohydrates', { valueAsNumber: true, min: 0 })}/><InputField label={fa.personalGenerated.dashboardpage_61} type="number" min="0" step="0.1" {...register('fat', { valueAsNumber: true, min: 0 })}/><InputField label={fa.personalGenerated.dashboardpage_62} type="number" min="0" step="0.1" {...register('fiber', { valueAsNumber: true, min: 0 })}/><InputField label={fa.personalGenerated.dashboardpage_63} type="number" min="0" step="0.1" {...register('totalSugar', { valueAsNumber: true, min: 0 })}/><InputField label={fa.personalGenerated.dashboardpage_64} type="number" min="0" step="0.1" {...register('saturatedFat', { valueAsNumber: true, min: 0 })}/><InputField label={fa.personalGenerated.labelform_104} type="number" min="0" step="0.1" {...register('sodium', { valueAsNumber: true, min: 0 })}/></div></fieldset>
    <TextareaField label={fa.personalGenerated.manualfoodform_133} {...register('notes')}/>
    <label className="flex min-h-12 items-center gap-3 rounded-xl bg-cream-200 px-4"><input type="checkbox" className="h-5 w-5 accent-jade-700" {...register('saveAsCustom')}/><span className="text-sm font-semibold">{fa.personalGenerated.manualfoodform_134}</span></label>
    <button type="submit" disabled={isSubmitting} className="btn-primary w-full disabled:opacity-50">{isSubmitting ? fa.personalGenerated.manualfoodform_135 : fa.personalGenerated.bottomnav_4}</button>
  </form>;
}
