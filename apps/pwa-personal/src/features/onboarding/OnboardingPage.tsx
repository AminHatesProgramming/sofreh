import { fa } from "@sofreh/i18n";
import { profileSchema } from '@sofreh/core';
import { useForm } from 'react-hook-form';
import { InputField, SelectField, TextareaField } from '../../components/FormField';
import { personalProfileDefaults } from '../../config/personal-profile';
import { db } from '../../db/database';
import { createId, nowIso } from '../../lib/id';
interface OnboardingValues {
    age: number;
    sex: 'male' | 'female' | 'other' | 'preferNotToSay';
    averageSteps: number;
    sleepHours: number;
    workoutTime: string;
    trainingExperience: 'beginner' | 'intermediate' | 'advanced';
    targetLossMinPercent: number;
    targetLossMaxPercent: number;
    allergies: string;
    dislikedFoods: string;
    dietaryRestrictions: string;
    medicalConditions: string;
    medications: string;
    kidneyDisease: boolean;
    diabetes: boolean;
    eatingDisorderHistory: boolean;
    waistCm: string;
    bodyFatPercent: string;
    averageCalories: string;
    weeklyWeighInDay: number;
    ownsFoodScale: boolean;
    budgetLevel: 'student' | 'limited' | 'moderate' | 'flexible';
    pantryFoods: string;
    mostlyFamilyMeals: boolean;
    disclaimerAccepted: boolean;
}
const split = (value: string) => value.split(/[،,]/).map((part) => part.trim()).filter(Boolean);
const optionalNumber = (value: string) => value.trim() ? Number(value) : undefined;
export function OnboardingPage() {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<OnboardingValues>({
        defaultValues: {
            age: personalProfileDefaults.age, sex: personalProfileDefaults.sex, averageSteps: personalProfileDefaults.averageSteps, sleepHours: personalProfileDefaults.sleepHours,
            workoutTime: personalProfileDefaults.workoutTime, trainingExperience: personalProfileDefaults.trainingExperience,
            targetLossMinPercent: personalProfileDefaults.targetLossMinPercent, targetLossMaxPercent: personalProfileDefaults.targetLossMaxPercent, weeklyWeighInDay: personalProfileDefaults.weeklyWeighInDay,
            ownsFoodScale: personalProfileDefaults.ownsFoodScale, budgetLevel: personalProfileDefaults.budgetLevel, mostlyFamilyMeals: personalProfileDefaults.mostlyFamilyMeals,
            allergies: '', dislikedFoods: '', dietaryRestrictions: '', medicalConditions: '', medications: '', pantryFoods: '',
            kidneyDisease: false, diabetes: false, eatingDisorderHistory: false, disclaimerAccepted: false,
        },
    });
    const submit = handleSubmit(async (values) => {
        const timestamp = nowIso();
        const profile = profileSchema.parse({
            id: createId('profile'), createdAt: timestamp, updatedAt: timestamp, name: personalProfileDefaults.name,
            age: Number(values.age), sex: values.sex, currentWeightKg: personalProfileDefaults.currentWeightKg, heightCm: personalProfileDefaults.heightCm,
            averageSteps: Number(values.averageSteps), sleepHours: Number(values.sleepHours), workoutTime: values.workoutTime,
            trainingExperience: values.trainingExperience, targetLossMinPercent: Number(values.targetLossMinPercent),
            targetLossMaxPercent: Number(values.targetLossMaxPercent), allergies: split(values.allergies), dislikedFoods: split(values.dislikedFoods),
            dietaryRestrictions: split(values.dietaryRestrictions), medicalConditions: split(values.medicalConditions), medications: split(values.medications),
            safetyFlags: { kidneyDisease: values.kidneyDisease, diabetes: values.diabetes, eatingDisorderHistory: values.eatingDisorderHistory },
            waistCm: optionalNumber(values.waistCm), bodyFatPercent: optionalNumber(values.bodyFatPercent), averageCalories: optionalNumber(values.averageCalories),
            weeklyWeighInDay: Number(values.weeklyWeighInDay), ownsFoodScale: values.ownsFoodScale, budgetLevel: values.budgetLevel,
            pantryFoods: split(values.pantryFoods), mostlyFamilyMeals: values.mostlyFamilyMeals, timezone: 'Asia/Tehran', digitPreference: 'persian',
            onboardingCompletedAt: timestamp,
        });
        await db.profiles.add(profile);
    });
    return <main id="main-content" className="min-h-screen bg-cream-100 px-4 py-8 md:py-14">
    <div className="mx-auto max-w-3xl">
      <header className="mb-8 text-center"><img src="/sofreh/brand/sofreh-logo-horizontal.svg" alt={fa.personalGenerated.onboardingpage_144} className="mx-auto h-28 w-auto"/><p className="mx-auto mt-2 max-w-xl text-sm leading-7 text-stone-600">{fa.personalGenerated.onboardingpage_145}</p></header>
      <form className="surface space-y-8 p-5 md:p-8" onSubmit={submit}>
        <section><p className="eyebrow mb-1">{fa.personalGenerated.onboardingpage_146}</p><h1 className="mb-4 text-xl font-black text-jade-800">{fa.personalGenerated.onboardingpage_147}</h1><div className="grid gap-4 md:grid-cols-2">
          <InputField label={fa.personalGenerated.onboardingpage_148} type="number" inputMode="numeric" {...register('age', { valueAsNumber: true, required: true, min: 16, max: 100 })} error={errors.age ? fa.personalGenerated.onboardingpage_149 : undefined}/>
          <SelectField label={fa.personalGenerated.onboardingpage_150} {...register('sex')}><option value="male">{fa.personalGenerated.onboardingpage_151}</option><option value="female">{fa.personalGenerated.onboardingpage_152}</option><option value="other">{fa.personalGenerated.onboardingpage_153}</option><option value="preferNotToSay">{fa.personalGenerated.onboardingpage_154}</option></SelectField>
          <InputField label={fa.personalGenerated.onboardingpage_155} type="number" {...register('averageSteps', { valueAsNumber: true, min: 0, required: true })}/>
          <InputField label={fa.personalGenerated.onboardingpage_156} type="number" step="0.5" {...register('sleepHours', { valueAsNumber: true, min: 0, max: 24, required: true })}/>
          <InputField label={fa.personalGenerated.onboardingpage_157} {...register('workoutTime', { required: true })}/>
          <SelectField label={fa.personalGenerated.onboardingpage_158} {...register('trainingExperience')}><option value="beginner">{fa.personalGenerated.onboardingpage_159}</option><option value="intermediate">{fa.personalGenerated.dashboardpage_53}</option><option value="advanced">{fa.personalGenerated.onboardingpage_160}</option></SelectField>
        </div><p className="mt-4 rounded-xl bg-jade-50 p-3 text-xs leading-6 text-jade-800">{fa.personalGenerated.onboardingpage_161}</p></section>

        <section><p className="eyebrow mb-1">{fa.personalGenerated.onboardingpage_162}</p><h2 className="mb-4 text-xl font-black text-jade-800">{fa.personalGenerated.onboardingpage_163}</h2><div className="grid gap-4 md:grid-cols-2">
          <InputField label={fa.personalGenerated.onboardingpage_164} type="number" step="0.05" {...register('targetLossMinPercent', { valueAsNumber: true, min: 0.25, max: 0.75, required: true })}/>
          <InputField label={fa.personalGenerated.onboardingpage_165} type="number" step="0.05" {...register('targetLossMaxPercent', { valueAsNumber: true, min: 0.25, max: 0.75, required: true })}/>
          <SelectField label={fa.personalGenerated.onboardingpage_166} {...register('weeklyWeighInDay', { valueAsNumber: true })}><option value="6">{fa.personalGenerated.onboardingpage_167}</option><option value="0">{fa.personalGenerated.onboardingpage_168}</option><option value="1">{fa.personalGenerated.onboardingpage_169}</option><option value="2">{fa.personalGenerated.onboardingpage_170}</option><option value="3">{fa.personalGenerated.onboardingpage_171}</option><option value="4">{fa.personalGenerated.onboardingpage_172}</option><option value="5">{fa.personalGenerated.onboardingpage_173}</option></SelectField>
          <SelectField label={fa.personalGenerated.onboardingpage_174} {...register('budgetLevel')}><option value="student">{fa.personalGenerated.onboardingpage_175}</option><option value="limited">{fa.personalGenerated.onboardingpage_176}</option><option value="moderate">{fa.personalGenerated.dashboardpage_53}</option><option value="flexible">{fa.personalGenerated.onboardingpage_177}</option></SelectField>
          <InputField label={fa.personalGenerated.onboardingpage_178} type="number" {...register('averageCalories')}/>
          <InputField label={fa.personalGenerated.onboardingpage_179} type="number" step="0.1" {...register('waistCm')}/>
          <InputField label={fa.personalGenerated.onboardingpage_180} type="number" step="0.1" {...register('bodyFatPercent')}/>
          <label className="flex min-h-12 items-center gap-3 rounded-xl border border-stone-200 px-3"><input type="checkbox" className="h-5 w-5 accent-jade-700" {...register('ownsFoodScale')}/><span className="text-sm font-semibold">{fa.personalGenerated.onboardingpage_181}</span></label>
          <label className="flex min-h-12 items-center gap-3 rounded-xl border border-stone-200 px-3"><input type="checkbox" className="h-5 w-5 accent-jade-700" {...register('mostlyFamilyMeals')}/><span className="text-sm font-semibold">{fa.personalGenerated.onboardingpage_182}</span></label>
        </div></section>

        <section><p className="eyebrow mb-1">{fa.personalGenerated.onboardingpage_183}</p><h2 className="mb-4 text-xl font-black text-jade-800">{fa.personalGenerated.onboardingpage_184}</h2><div className="grid gap-4 md:grid-cols-2">
          <TextareaField label={fa.personalGenerated.onboardingpage_185} {...register('allergies')}/>
          <TextareaField label={fa.personalGenerated.onboardingpage_186} {...register('dislikedFoods')}/>
          <TextareaField label={fa.personalGenerated.onboardingpage_187} {...register('dietaryRestrictions')}/>
          <TextareaField label={fa.personalGenerated.onboardingpage_188} placeholder={fa.personalGenerated.onboardingpage_189} {...register('pantryFoods')}/>
        </div><p className="mt-2 text-xs text-stone-500">{fa.personalGenerated.onboardingpage_190}</p></section>

        <section><p className="eyebrow mb-1">{fa.personalGenerated.onboardingpage_191}</p><h2 className="mb-2 text-xl font-black text-jade-800">{fa.personalGenerated.onboardingpage_192}</h2><p className="mb-4 text-sm leading-7 text-stone-600">{fa.personalGenerated.onboardingpage_193}</p><div className="grid gap-4 md:grid-cols-2">
          <TextareaField label={fa.personalGenerated.onboardingpage_194} {...register('medicalConditions')}/>
          <TextareaField label={fa.personalGenerated.onboardingpage_195} {...register('medications')}/>
        </div><div className="mt-4 grid gap-3 md:grid-cols-3">
          {[['kidneyDisease', fa.personalGenerated.onboardingpage_196], ['diabetes', fa.personalGenerated.onboardingpage_197], ['eatingDisorderHistory', fa.personalGenerated.onboardingpage_198]].map(([name, label]) => <label key={name} className="flex min-h-12 items-center gap-3 rounded-xl border border-stone-200 px-3"><input type="checkbox" className="h-5 w-5 accent-jade-700" {...register(name as 'kidneyDisease' | 'diabetes' | 'eatingDisorderHistory')}/><span className="text-sm font-semibold">{label}</span></label>)}
        </div><label className="mt-5 flex items-start gap-3 rounded-xl bg-amber-50 p-4"><input type="checkbox" className="mt-1 h-5 w-5 accent-jade-700" {...register('disclaimerAccepted', { required: true })}/><span className="text-sm leading-7 text-amber-950">{fa.personalGenerated.onboardingpage_199}</span></label>{errors.disclaimerAccepted && <p className="mt-2 text-sm text-red-700" role="alert">{fa.personalGenerated.onboardingpage_200}</p>}</section>

        <button type="submit" disabled={isSubmitting} className="btn-primary w-full disabled:opacity-50">{isSubmitting ? fa.personalGenerated.manualfoodform_135 : fa.personalGenerated.onboardingpage_201}</button>
      </form>
    </div>
  </main>;
}
