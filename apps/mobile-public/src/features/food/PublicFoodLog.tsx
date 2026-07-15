import type { Profile } from '@sofreh/core';
import { parseLocalFoodText } from '@sofreh/food-parser';
import { faPublic as fa } from '@sofreh/i18n';
import { foodEntrySchema, scaleNutrients } from '@sofreh/nutrition';
import { Card, Field, PageHeading } from '@sofreh/ui';
import { useLiveQuery } from 'dexie-react-hooks';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { db } from '../../db/database';
import { formatNumber, localIsoDate } from '../../lib/format';

interface Values { nameFa: string; mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'preWorkout' | 'postWorkout'; amount: number; unit: string; calories: number; protein: number; carbohydrates: number; fat: number; fiber: number; barcode: string; labelBasisAmount: number }

export function PublicFoodLog({ profile }: { profile: Profile }) {
  const localDate = localIsoDate(new Date(), profile.timezone);
  const entries = useLiveQuery(() => db.foodEntries.where('localDate').equals(localDate).reverse().sortBy('createdAt'), [localDate], []);
  const [quickText, setQuickText] = useState('');
  const [parsedItems, setParsedItems] = useState<ReturnType<typeof parseLocalFoodText>>([]);
  const [parsedSource, setParsedSource] = useState(false);
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<Values>({ defaultValues: { mealType: 'snack', amount: 1, unit: fa.common.gram, calories: 0, protein: 0, carbohydrates: 0, fat: 0, fiber: 0, barcode: '', labelBasisAmount: 0 } });
  const number = (value: number) => formatNumber(value, profile.digitPreference, 1);
  const submit = handleSubmit(async (values) => {
    const timestamp = new Date().toISOString();
    const enteredNutrients = { calories: Number(values.calories), protein: Number(values.protein), carbohydrates: Number(values.carbohydrates), fat: Number(values.fat), fiber: Number(values.fiber), totalSugar: 0, saturatedFat: 0, sodium: 0 };
    const nutrients = Number(values.labelBasisAmount) > 0
      ? scaleNutrients(enteredNutrients, Number(values.amount), Number(values.labelBasisAmount))
      : enteredNutrients;
    const barcode = values.barcode.trim();
    const entry = foodEntrySchema.parse({
      id: `food_${crypto.randomUUID()}`, createdAt: timestamp, updatedAt: timestamp, localDate,
      mealType: values.mealType, nameFa: values.nameFa, amount: Number(values.amount), unit: values.unit,
      ...(barcode ? { foodId: `barcode_${barcode}` } : {}), nutrients,
      confidence: parsedSource ? 'medium' : 'high', source: Number(values.labelBasisAmount) > 0 ? 'label' : parsedSource ? 'parsed' : 'manual',
      assumptionsFa: parsedSource ? [fa.foodLog.quickParserHint] : [], notes: '',
    });
    await db.foodEntries.add(entry);
    reset();
    setParsedSource(false);
  });

  const applyParsed = (index: number) => {
    const item = parsedItems[index];
    if (!item) return;
    setValue('nameFa', item.normalizedNameFa);
    setValue('amount', item.quantity);
    setValue('unit', item.unit);
    setParsedSource(true);
  };

  return <div className="stack-xl"><PageHeading title={fa.foodLog.title} description={fa.foodLog.description} />
    <Card className="stack"><h2>{fa.foodLog.quickParser}</h2><p>{fa.foodLog.quickParserHint}</p><div className="button-row"><input className="grow" value={quickText} placeholder={fa.foodLog.quickParserPlaceholder} onChange={(event) => setQuickText(event.target.value)} /><button className="secondary-button" type="button" onClick={() => setParsedItems(parseLocalFoodText(quickText))}>{fa.foodLog.parse}</button></div>{parsedItems.length ? <div className="stack"><h3>{fa.foodLog.parsedItems}</h3>{parsedItems.map((item, index) => <button className="parsed-row" type="button" key={`${item.originalText}-${index}`} onClick={() => applyParsed(index)}><b>{item.normalizedNameFa}</b><span>{number(item.quantity)} {item.unit} · {fa.foodLog.useParsed}</span></button>)}</div> : null}</Card>
    <Card><form className="form-grid" onSubmit={submit}>
      <Field label={fa.foodLog.name}><input {...register('nameFa', { required: true })} /></Field>
      <Field label={fa.foodLog.meal}><select {...register('mealType')}>{Object.entries(fa.meal).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></Field>
      <Field label={fa.foodLog.amount}><input type="number" step="0.1" {...register('amount', { valueAsNumber: true, min: 0.01, required: true })} /></Field>
      <Field label={fa.foodLog.unit}><input {...register('unit', { required: true })} /></Field>
      <Field label={fa.foodLog.calories}><input type="number" step="0.1" {...register('calories', { valueAsNumber: true, min: 0, required: true })} /></Field>
      <Field label={fa.foodLog.protein}><input type="number" step="0.1" {...register('protein', { valueAsNumber: true, min: 0, required: true })} /></Field>
      <Field label={fa.foodLog.carbohydrates}><input type="number" step="0.1" {...register('carbohydrates', { valueAsNumber: true, min: 0, required: true })} /></Field>
      <Field label={fa.foodLog.fat}><input type="number" step="0.1" {...register('fat', { valueAsNumber: true, min: 0, required: true })} /></Field>
      <Field label={fa.foodLog.fiber}><input type="number" step="0.1" {...register('fiber', { valueAsNumber: true, min: 0, required: true })} /></Field>
      <Field label={fa.foodLog.barcode}><input inputMode="numeric" {...register('barcode')} /></Field>
      <Field label={fa.foodLog.labelBasis} hint={fa.foodLog.labelBasisHint}><input type="number" step="0.1" min="0" {...register('labelBasisAmount', { valueAsNumber: true, min: 0 })} /></Field>
      {Object.keys(errors).length > 0 ? <p className="error" role="alert">{fa.errors.validation}</p> : null}<button className="primary-button" type="submit">{fa.foodLog.add}</button>
    </form></Card>
    <section className="stack"><h2>{fa.foodLog.today}</h2>{entries?.length ? entries.map((entry) => <Card key={entry.id} className="food-row"><div><strong>{entry.nameFa}</strong><p>{fa.meal[entry.mealType]}</p></div><div><b>{number(entry.nutrients.calories)} {fa.common.calorie}</b><button className="text-button danger" type="button" onClick={() => db.foodEntries.delete(entry.id)}>{fa.common.delete}</button></div></Card>) : <Card>{fa.foodLog.empty}</Card>}</section>
  </div>;
}
