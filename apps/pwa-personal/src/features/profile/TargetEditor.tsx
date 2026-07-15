import { fa } from "@sofreh/i18n";
import { dailyTargetSchema, type Profile } from '@sofreh/core';
import { defaultTargets } from '@sofreh/nutrition';
import { useLiveQuery } from 'dexie-react-hooks';
import { useForm } from 'react-hook-form';
import { InputField } from '../../components/FormField';
import { db } from '../../db/database';
import { useToday } from '../../hooks/use-today';
import { createId, nowIso } from '../../lib/id';
interface Values {
    mainCalories: number;
    optionalCalories: number;
    restCalories: number;
    protein: number;
    fat: number;
}
export function TargetEditor({ profile, onSaved }: {
    profile: Profile;
    onSaved: () => void;
}) {
    const today = useToday(profile.timezone);
    const latest = useLiveQuery(() => db.dailyTargets.orderBy('activeFrom').reverse().limit(3).toArray(), []);
    const byType = Object.fromEntries((latest ?? []).map((target) => [target.dayType, target]));
    const { register, handleSubmit, formState: { isSubmitting } } = useForm<Values>({ values: {
            mainCalories: byType.mainWorkout?.calories ?? defaultTargets.mainWorkout.calories,
            optionalCalories: byType.optionalWorkout?.calories ?? defaultTargets.optionalWorkout.calories,
            restCalories: byType.rest?.calories ?? defaultTargets.rest.calories,
            protein: byType.mainWorkout?.protein ?? defaultTargets.mainWorkout.protein,
            fat: byType.mainWorkout?.fat ?? defaultTargets.mainWorkout.fat,
        } });
    const submit = handleSubmit(async (values) => {
        const timestamp = nowIso();
        const calorieByType = { mainWorkout: Number(values.mainCalories), optionalWorkout: Number(values.optionalCalories), rest: Number(values.restCalories) } as const;
        await db.dailyTargets.bulkAdd((Object.keys(calorieByType) as Array<keyof typeof calorieByType>).map((dayType) => dailyTargetSchema.parse({ id: createId('target'), createdAt: timestamp, updatedAt: timestamp, profileId: profile.id, dayType, calories: calorieByType[dayType], protein: Number(values.protein), fat: Number(values.fat), activeFrom: today, reasonFa: fa.personalGenerated.targeteditor_240, confirmedByUser: true })));
        onSaved();
    });
    return <form onSubmit={submit}><div className="grid grid-cols-2 gap-3 md:grid-cols-3"><InputField label={fa.personalGenerated.targeteditor_241} type="number" min="1200" max="6000" {...register('mainCalories', { valueAsNumber: true })}/><InputField label={fa.personalGenerated.targeteditor_242} type="number" min="1200" max="6000" {...register('optionalCalories', { valueAsNumber: true })}/><InputField label={fa.personalGenerated.targeteditor_243} type="number" min="1200" max="6000" {...register('restCalories', { valueAsNumber: true })}/><InputField label={fa.personalGenerated.targeteditor_244} type="number" min="40" max="400" {...register('protein', { valueAsNumber: true })}/><InputField label={fa.personalGenerated.targeteditor_245} type="number" min="20" max="250" {...register('fat', { valueAsNumber: true })}/></div><p className="mt-3 text-xs leading-6 text-stone-500">{fa.personalGenerated.targeteditor_246}</p><button className="btn-primary mt-4 w-full" disabled={isSubmitting}>{fa.personalGenerated.targeteditor_247}</button></form>;
}
