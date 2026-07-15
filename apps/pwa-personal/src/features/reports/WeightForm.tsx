import { fa } from "@sofreh/i18n";
import { weightLogSchema } from '@sofreh/coaching';
import type { Profile } from '@sofreh/core';
import { useForm } from 'react-hook-form';
import { InputField, TextareaField } from '../../components/FormField';
import { db } from '../../db/database';
import { createId, nowIso } from '../../lib/id';
interface Values {
    weightKg: number;
    waistCm: string;
    note: string;
    officialWeekly: boolean;
    morning: boolean;
    afterBathroom: boolean;
    fasted: boolean;
    sameScale: boolean;
    similarClothing: boolean;
}
export function WeightForm({ profile, localDate, onSaved }: {
    profile: Profile;
    localDate: string;
    onSaved: () => void;
}) {
    const { register, handleSubmit, reset, formState: { errors } } = useForm<Values>({ defaultValues: { weightKg: profile.currentWeightKg, waistCm: '', note: '', officialWeekly: false, morning: true, afterBathroom: true, fasted: true, sameScale: true, similarClothing: true } });
    const submit = handleSubmit(async (values) => {
        const timestamp = nowIso();
        const conditions = (['morning', 'afterBathroom', 'fasted', 'sameScale', 'similarClothing'] as const).filter((condition) => values[condition]);
        await db.weightLogs.add(weightLogSchema.parse({ id: createId('weight'), createdAt: timestamp, updatedAt: timestamp, localDate, weightKg: Number(values.weightKg), ...(values.waistCm.trim() ? { waistCm: Number(values.waistCm) } : {}), conditions, note: values.note, source: 'manual', officialWeekly: values.officialWeekly }));
        reset();
        onSaved();
    });
    return <form onSubmit={submit} className="space-y-4"><div className="grid gap-3 md:grid-cols-2"><InputField label={fa.personalGenerated.weightform_275} type="number" step="0.05" min="30" max="350" {...register('weightKg', { valueAsNumber: true, min: 30, max: 350, required: true })} error={errors.weightKg ? fa.personalGenerated.weightform_276 : undefined}/><InputField label={fa.personalGenerated.weightform_277} type="number" step="0.1" {...register('waistCm')}/></div><fieldset><legend className="label">{fa.personalGenerated.weightform_278}</legend><div className="grid grid-cols-2 gap-2 text-xs md:grid-cols-5">{([['morning', fa.personalGenerated.weightform_279], ['afterBathroom', fa.personalGenerated.weightform_280], ['fasted', fa.personalGenerated.weightform_281], ['sameScale', fa.personalGenerated.weightform_282], ['similarClothing', fa.personalGenerated.weightform_283]] as const).map(([name, label]) => <label key={name} className="flex min-h-11 items-center gap-2 rounded-xl bg-cream-200 px-3"><input type="checkbox" className="accent-jade-700" {...register(name)}/>{label}</label>)}</div></fieldset><TextareaField label={fa.personalGenerated.manualfoodform_133} {...register('note')}/><label className="flex min-h-12 items-center gap-3 rounded-xl border border-jade-100 px-3"><input type="checkbox" className="h-5 w-5 accent-jade-700" {...register('officialWeekly')}/><span className="text-sm font-semibold">{fa.personalGenerated.weightform_284}</span></label><button className="btn-primary w-full">{fa.personalGenerated.assistantpage_31}</button></form>;
}
