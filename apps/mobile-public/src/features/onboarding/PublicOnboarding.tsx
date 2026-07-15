import { faPublic as fa } from '@sofreh/i18n';
import { Field, PageHeading } from '@sofreh/ui';
import { workoutPlanSchema } from '@sofreh/workout';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { db } from '../../db/database';
import { publicProfileSchema } from './schema';

type YesNo = 'yes' | 'no';

interface Values {
  name: string;
  age: number;
  sex: 'male' | 'female' | 'other' | 'preferNotToSay';
  currentWeightKg: number;
  heightCm: number;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'veryActive';
  averageSteps: number;
  sleepHours: number;
  workoutTime: string;
  workoutDurationMinutes: number;
  trainingExperience: 'beginner' | 'intermediate' | 'advanced';
  trainingDaysPerWeek: number;
  trainingWeekdays: string[];
  workoutType: string;
  goal: 'fatLoss' | 'maintain' | 'muscleGain';
  targetLossMinPercent: number;
  targetLossMaxPercent: number;
  allergies: string;
  dislikedFoods: string;
  dietaryRestrictions: string;
  medicalConditions: string;
  medications: string;
  kidneyDisease: YesNo;
  diabetes: YesNo;
  eatingDisorderHistory: YesNo;
  pregnancy: YesNo;
  physicianDiet: YesNo;
  unexplainedRapidLoss: YesNo;
  severeSymptoms: YesNo;
  ownsFoodScale: YesNo;
  budgetLevel: 'student' | 'limited' | 'moderate' | 'flexible';
  mostlyFamilyMeals: YesNo;
  canCook: YesNo;
  pantryFoods: string;
  weeklyWeighInDay: number;
  digitPreference: 'persian' | 'latin';
  waistCm: string;
  bodyFatPercent: string;
  targetWeightKg: string;
  exactPlan: string;
  privacyAccepted: boolean;
}

const split = (value: string) => value.trim().toLowerCase() === 'ندارم'
  ? []
  : value.split(/[،,]/u).map((part) => part.trim()).filter(Boolean);
const optionalNumber = (value: string) => value.trim() ? Number(value) : undefined;
const yes = (value: YesNo) => value === 'yes';

export function PublicOnboarding() {
  const [photo, setPhoto] = useState<string>();
  const [submitError, setSubmitError] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Values>({
    defaultValues: {
      activityLevel: 'moderate', trainingExperience: 'beginner', trainingDaysPerWeek: 3, trainingWeekdays: [],
      goal: 'fatLoss', budgetLevel: 'moderate', digitPreference: 'persian',
      targetLossMinPercent: 0.25, targetLossMaxPercent: 0.5, weeklyWeighInDay: 5,
      allergies: '', dislikedFoods: '', dietaryRestrictions: '', medicalConditions: '', medications: '', pantryFoods: '',
      kidneyDisease: 'no', diabetes: 'no', eatingDisorderHistory: 'no', pregnancy: 'no', physicianDiet: 'no',
      unexplainedRapidLoss: 'no', severeSymptoms: 'no', ownsFoodScale: 'no', mostlyFamilyMeals: 'yes', canCook: 'yes', privacyAccepted: false,
    },
  });
  const required = { required: fa.errors.validation } as const;

  const readPhoto = (file: File | undefined) => {
    if (!file) { setPhoto(undefined); return; }
    const reader = new FileReader();
    reader.addEventListener('load', () => setPhoto(typeof reader.result === 'string' ? reader.result : undefined));
    reader.readAsDataURL(file);
  };

  const submit = handleSubmit(async (values) => {
    setSubmitError('');
    const trainingWeekdays = (values.trainingWeekdays ?? []).map(Number);
    if (trainingWeekdays.length !== Number(values.trainingDaysPerWeek)) {
      setSubmitError(fa.onboarding.trainingDaysMismatch);
      return;
    }
    try {
      const timestamp = new Date().toISOString();
      const profile = publicProfileSchema.parse({
        id: `profile_${crypto.randomUUID()}`,
        createdAt: timestamp,
        updatedAt: timestamp,
        onboardingCompletedAt: timestamp,
        privacyAcceptedAt: timestamp,
        name: values.name,
        age: Number(values.age),
        sex: values.sex,
        currentWeightKg: Number(values.currentWeightKg),
        heightCm: Number(values.heightCm),
        activityLevel: values.activityLevel,
        averageSteps: Number(values.averageSteps),
        sleepHours: Number(values.sleepHours),
        workoutTime: values.workoutTime,
        workoutDurationMinutes: Number(values.workoutDurationMinutes),
        trainingExperience: values.trainingExperience,
        trainingDaysPerWeek: Number(values.trainingDaysPerWeek),
        trainingWeekdays,
        workoutType: values.workoutType,
        goal: values.goal,
        targetLossMinPercent: Number(values.targetLossMinPercent),
        targetLossMaxPercent: Number(values.targetLossMaxPercent),
        allergies: split(values.allergies),
        dislikedFoods: split(values.dislikedFoods),
        dietaryRestrictions: split(values.dietaryRestrictions),
        medicalConditions: split(values.medicalConditions),
        medications: split(values.medications),
        safetyFlags: {
          kidneyDisease: yes(values.kidneyDisease),
          diabetes: yes(values.diabetes),
          eatingDisorderHistory: yes(values.eatingDisorderHistory),
          pregnancy: yes(values.pregnancy),
          physicianDiet: yes(values.physicianDiet),
          unexplainedRapidLoss: yes(values.unexplainedRapidLoss),
          severeSymptoms: yes(values.severeSymptoms),
        },
        weeklyWeighInDay: Number(values.weeklyWeighInDay),
        ownsFoodScale: yes(values.ownsFoodScale),
        budgetLevel: values.budgetLevel,
        pantryFoods: split(values.pantryFoods),
        mostlyFamilyMeals: yes(values.mostlyFamilyMeals),
        canCook: yes(values.canCook),
        timezone: 'Asia/Tehran',
        digitPreference: values.digitPreference,
        waistCm: optionalNumber(values.waistCm),
        bodyFatPercent: optionalNumber(values.bodyFatPercent),
        targetWeightKg: optionalNumber(values.targetWeightKg),
        progressPhotoDataUrl: photo,
        exactPlan: values.exactPlan.trim() || undefined,
      });
      const plan = workoutPlanSchema.parse({ days: fa.weekdays.map((nameFa, index) => {
        const isRestDay = !trainingWeekdays.includes(index);
        return {
          id: crypto.randomUUID(), nameFa, sessionNameFa: isRestDay ? fa.workout.restDay : values.workoutType,
          sessionType: 'strength', intensity: 'moderate', isRestDay,
          durationMinutes: isRestDay ? 0 : Number(values.workoutDurationMinutes),
          exercises: isRestDay ? [] : [{ id: crypto.randomUUID(), nameFa: fa.workout.defaultExercise, sets: 3, repetitions: fa.workout.defaultRepetitions }],
        };
      }) });
      await db.transaction('rw', db.profiles, db.settings, async () => {
        await db.profiles.add(profile);
        await db.settings.put({ id: 'workout-plan', key: 'workout-plan', value: plan, createdAt: timestamp, updatedAt: timestamp });
      });
    } catch {
      setSubmitError(fa.errors.validation);
    }
  });

  const error = Object.keys(errors).length > 0 ? <p className="error" role="alert">{fa.errors.validation}</p> : null;
  const yesNoOptions = <><option value="yes">{fa.common.yes}</option><option value="no">{fa.common.no}</option></>;

  return <main id="main-content" className="onboarding-page">
    <div className="onboarding-wrap">
      <PageHeading title={fa.onboarding.title} description={fa.onboarding.description} />
      <form className="stack-xl" onSubmit={submit} noValidate>
        <section className="panel stack"><h2>{fa.onboarding.identity}</h2><div className="form-grid">
          <Field label={fa.onboarding.name}><input {...register('name', required)} /></Field>
          <Field label={fa.onboarding.age}><input type="number" inputMode="numeric" {...register('age', { ...required, valueAsNumber: true, min: 16, max: 100 })} /></Field>
          <Field label={fa.onboarding.sex}><select {...register('sex', required)}><option value="male">{fa.onboarding.sexMale}</option><option value="female">{fa.onboarding.sexFemale}</option><option value="other">{fa.onboarding.sexOther}</option><option value="preferNotToSay">{fa.onboarding.sexPreferNot}</option></select></Field>
          <Field label={fa.onboarding.weight}><input type="number" step="0.1" {...register('currentWeightKg', { ...required, valueAsNumber: true, min: 30, max: 350 })} /></Field>
          <Field label={fa.onboarding.height}><input type="number" step="0.1" {...register('heightCm', { ...required, valueAsNumber: true, min: 120, max: 240 })} /></Field>
        </div></section>

        <section className="panel stack"><h2>{fa.onboarding.activity}</h2><div className="form-grid">
          <Field label={fa.onboarding.activityLevel}><select {...register('activityLevel', required)}><option value="sedentary">{fa.onboarding.sedentary}</option><option value="light">{fa.onboarding.lightActivity}</option><option value="moderate">{fa.onboarding.moderateActivity}</option><option value="active">{fa.onboarding.active}</option><option value="veryActive">{fa.onboarding.veryActive}</option></select></Field>
          <Field label={fa.onboarding.steps}><input type="number" {...register('averageSteps', { ...required, valueAsNumber: true, min: 0, max: 100000 })} /></Field>
          <Field label={fa.onboarding.sleep}><input type="number" step="0.25" {...register('sleepHours', { ...required, valueAsNumber: true, min: 0, max: 24 })} /></Field>
          <Field label={fa.onboarding.workoutTime}><input {...register('workoutTime', required)} /></Field>
          <Field label={fa.onboarding.workoutDuration}><input type="number" {...register('workoutDurationMinutes', { ...required, valueAsNumber: true, min: 10, max: 300 })} /></Field>
          <Field label={fa.onboarding.experience}><select {...register('trainingExperience', required)}><option value="beginner">{fa.onboarding.beginner}</option><option value="intermediate">{fa.onboarding.intermediate}</option><option value="advanced">{fa.onboarding.advanced}</option></select></Field>
          <Field label={fa.onboarding.trainingDaysCount}><input type="number" {...register('trainingDaysPerWeek', { ...required, valueAsNumber: true, min: 0, max: 7 })} /></Field>
          <Field label={fa.onboarding.workoutType}><input {...register('workoutType', required)} /></Field>
        </div></section>
        <section className="panel stack"><h2>{fa.onboarding.trainingDays}</h2><div className="check-grid">{fa.weekdays.map((day, index) => <label className="check-row" key={day}><input type="checkbox" value={index} {...register('trainingWeekdays')} /><span>{day}</span></label>)}</div></section>

        <section className="panel stack"><h2>{fa.onboarding.goal}</h2><div className="form-grid">
          <Field label={fa.onboarding.goalLabel}><select {...register('goal', required)}><option value="fatLoss">{fa.onboarding.fatLoss}</option><option value="maintain">{fa.onboarding.maintain}</option><option value="muscleGain">{fa.onboarding.muscleGain}</option></select></Field>
          <Field label={fa.onboarding.lossRateMin}><input type="number" step="0.05" {...register('targetLossMinPercent', { ...required, valueAsNumber: true, min: 0.25, max: 0.75 })} /></Field>
          <Field label={fa.onboarding.lossRateMax}><input type="number" step="0.05" {...register('targetLossMaxPercent', { ...required, valueAsNumber: true, min: 0.25, max: 0.75 })} /></Field>
          <Field label={fa.onboarding.targetWeight}><input type="number" step="0.1" {...register('targetWeightKg')} /></Field>
        </div></section>

        <section className="panel stack"><h2>{fa.onboarding.health}</h2><p className="hint">{fa.onboarding.writeNone}</p><div className="form-grid">
          <Field label={fa.onboarding.allergies}><textarea {...register('allergies', required)} /></Field>
          <Field label={fa.onboarding.disliked}><textarea {...register('dislikedFoods', required)} /></Field>
          <Field label={fa.onboarding.restrictions}><textarea {...register('dietaryRestrictions', required)} /></Field>
          <Field label={fa.onboarding.conditions}><textarea {...register('medicalConditions', required)} /></Field>
          <Field label={fa.onboarding.medications}><textarea {...register('medications', required)} /></Field>
          <Field label={fa.onboarding.kidney}><select {...register('kidneyDisease', required)}>{yesNoOptions}</select></Field>
          <Field label={fa.onboarding.diabetes}><select {...register('diabetes', required)}>{yesNoOptions}</select></Field>
          <Field label={fa.onboarding.eatingDisorder}><select {...register('eatingDisorderHistory', required)}>{yesNoOptions}</select></Field>
          <Field label={fa.onboarding.pregnancy}><select {...register('pregnancy', required)}>{yesNoOptions}</select></Field>
          <Field label={fa.onboarding.physicianDiet}><select {...register('physicianDiet', required)}>{yesNoOptions}</select></Field>
          <Field label={fa.onboarding.rapidLoss}><select {...register('unexplainedRapidLoss', required)}>{yesNoOptions}</select></Field>
          <Field label={fa.onboarding.severeSymptoms}><select {...register('severeSymptoms', required)}>{yesNoOptions}</select></Field>
        </div><p className="safety-note">{fa.safety.notice}</p></section>

        <section className="panel stack"><h2>{fa.onboarding.lifestyle}</h2><div className="form-grid">
          <Field label={fa.onboarding.foodScale}><select {...register('ownsFoodScale', required)}>{yesNoOptions}</select></Field>
          <Field label={fa.onboarding.budget}><select {...register('budgetLevel', required)}><option value="student">{fa.onboarding.student}</option><option value="limited">{fa.onboarding.limited}</option><option value="moderate">{fa.onboarding.moderate}</option><option value="flexible">{fa.onboarding.flexible}</option></select></Field>
          <Field label={fa.onboarding.familyMeals}><select {...register('mostlyFamilyMeals', required)}>{yesNoOptions}</select></Field>
          <Field label={fa.onboarding.canCook}><select {...register('canCook', required)}>{yesNoOptions}</select></Field>
          <Field label={fa.onboarding.pantry} hint={fa.onboarding.writeNone}><textarea {...register('pantryFoods', required)} /></Field>
          <Field label={fa.onboarding.weeklyDay}><select {...register('weeklyWeighInDay', { valueAsNumber: true })}>{fa.weekdays.map((day, index) => <option key={day} value={index}>{day}</option>)}</select></Field>
          <Field label={fa.profile.digits}><select {...register('digitPreference', required)}><option value="persian">{fa.profile.persianDigits}</option><option value="latin">{fa.profile.latinDigits}</option></select></Field>
        </div></section>

        <section className="panel stack"><h2>{fa.onboarding.optionalMeasures}</h2><div className="form-grid">
          <Field label={fa.onboarding.waist}><input type="number" step="0.1" {...register('waistCm')} /></Field>
          <Field label={fa.onboarding.bodyFat}><input type="number" step="0.1" {...register('bodyFatPercent')} /></Field>
          <Field label={fa.onboarding.progressPhoto}><input type="file" accept="image/*" onChange={(event) => readPhoto(event.target.files?.[0])} /></Field>
          <Field label={fa.onboarding.exactPlan}><textarea {...register('exactPlan')} /></Field>
        </div></section>

        <section className="panel stack"><h2>{fa.onboarding.privacyStep}</h2><p>{fa.privacy.localFirst}</p><p>{fa.privacy.aiConsent}</p><label className="check-row"><input type="checkbox" {...register('privacyAccepted', { required: true })} /><span>{fa.privacy.accept}</span></label></section>
        {error}{submitError ? <p className="error" role="alert">{submitError}</p> : null}
        <button className="primary-button" type="submit" disabled={isSubmitting}>{isSubmitting ? fa.common.loading : fa.onboarding.finish}</button>
      </form>
    </div>
  </main>;
}
