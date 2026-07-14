import { profileSchema } from '@sofreh/shared';
import { useForm } from 'react-hook-form';
import { InputField, SelectField, TextareaField } from '../../components/FormField';
import { db } from '../../db/database';
import { createId, nowIso } from '../../lib/id';

interface OnboardingValues {
  age: number; sex: 'male' | 'female' | 'other' | 'preferNotToSay'; averageSteps: number; sleepHours: number;
  workoutTime: string; trainingExperience: 'beginner' | 'intermediate' | 'advanced'; targetLossMinPercent: number; targetLossMaxPercent: number;
  allergies: string; dislikedFoods: string; dietaryRestrictions: string; medicalConditions: string; medications: string;
  kidneyDisease: boolean; diabetes: boolean; eatingDisorderHistory: boolean; waistCm: string; bodyFatPercent: string; averageCalories: string;
  weeklyWeighInDay: number; ownsFoodScale: boolean; budgetLevel: 'student' | 'limited' | 'moderate' | 'flexible'; pantryFoods: string;
  mostlyFamilyMeals: boolean; disclaimerAccepted: boolean;
}

const split = (value: string) => value.split(/[،,]/).map((part) => part.trim()).filter(Boolean);
const optionalNumber = (value: string) => value.trim() ? Number(value) : undefined;

export function OnboardingPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<OnboardingValues>({
    defaultValues: {
      age: 22, sex: 'male', averageSteps: 5000, sleepHours: 7,
      workoutTime: 'چهار روز اصلی، هر جلسه حدود ۱٫۵ ساعت', trainingExperience: 'intermediate',
      targetLossMinPercent: 0.35, targetLossMaxPercent: 0.65, weeklyWeighInDay: 5,
      ownsFoodScale: false, budgetLevel: 'student', mostlyFamilyMeals: true,
      allergies: '', dislikedFoods: '', dietaryRestrictions: '', medicalConditions: '', medications: '', pantryFoods: '',
      kidneyDisease: false, diabetes: false, eatingDisorderHistory: false, disclaimerAccepted: false,
    },
  });

  const submit = handleSubmit(async (values) => {
    const timestamp = nowIso();
    const profile = profileSchema.parse({
      id: createId('profile'), createdAt: timestamp, updatedAt: timestamp, name: '',
      age: Number(values.age), sex: values.sex, currentWeightKg: 96, heightCm: 194,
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
      <header className="mb-8 text-center"><img src="/sofreh/brand/sofreh-logo-horizontal.svg" alt="سُفره" className="mx-auto h-28 w-auto" /><p className="mx-auto mt-2 max-w-xl text-sm leading-7 text-stone-600">چند پاسخ کوتاه کمک می‌کند هدف‌های اولیه متناسب و ایمن بمانند. بعداً همهٔ موارد قابل ویرایش‌اند.</p></header>
      <form className="surface space-y-8 p-5 md:p-8" onSubmit={submit}>
        <section><p className="eyebrow mb-1">۱ از ۴</p><h1 className="mb-4 text-xl font-black text-jade-800">بدن و سبک زندگی</h1><div className="grid gap-4 md:grid-cols-2">
          <InputField label="سن" type="number" inputMode="numeric" {...register('age', { valueAsNumber: true, required: true, min: 16, max: 100 })} error={errors.age ? 'سن باید بین ۱۶ تا ۱۰۰ باشد.' : undefined} />
          <SelectField label="جنسیت" {...register('sex')}><option value="male">مرد</option><option value="female">زن</option><option value="other">سایر</option><option value="preferNotToSay">ترجیح می‌دهم نگویم</option></SelectField>
          <InputField label="میانگین قدم روزانه" type="number" {...register('averageSteps', { valueAsNumber: true, min: 0, required: true })} />
          <InputField label="خواب معمول (ساعت)" type="number" step="0.5" {...register('sleepHours', { valueAsNumber: true, min: 0, max: 24, required: true })} />
          <InputField label="زمان و مدت تقریبی تمرین" {...register('workoutTime', { required: true })} />
          <SelectField label="سابقهٔ تمرین" {...register('trainingExperience')}><option value="beginner">تازه‌کار</option><option value="intermediate">متوسط</option><option value="advanced">پیشرفته</option></SelectField>
        </div><p className="mt-4 rounded-xl bg-jade-50 p-3 text-xs leading-6 text-jade-800">پروفایل آغازین: وزن ۹۶ کیلوگرم، قد ۱۹۴ سانتی‌متر و هدف کاهش تدریجی چربی با حفظ عملکرد تمرین.</p></section>

        <section><p className="eyebrow mb-1">۲ از ۴</p><h2 className="mb-4 text-xl font-black text-jade-800">هدف و ترجیحات</h2><div className="grid gap-4 md:grid-cols-2">
          <InputField label="کمینهٔ کاهش هفتگی (درصد وزن)" type="number" step="0.05" {...register('targetLossMinPercent', { valueAsNumber: true, min: 0.25, max: 0.75, required: true })} />
          <InputField label="بیشینهٔ کاهش هفتگی (درصد وزن)" type="number" step="0.05" {...register('targetLossMaxPercent', { valueAsNumber: true, min: 0.25, max: 0.75, required: true })} />
          <SelectField label="روز رسمی وزن‌کشی هفتگی" {...register('weeklyWeighInDay', { valueAsNumber: true })}><option value="6">شنبه</option><option value="0">یکشنبه</option><option value="1">دوشنبه</option><option value="2">سه‌شنبه</option><option value="3">چهارشنبه</option><option value="4">پنج‌شنبه</option><option value="5">جمعه</option></SelectField>
          <SelectField label="سطح بودجه" {...register('budgetLevel')}><option value="student">دانشجویی</option><option value="limited">محدود</option><option value="moderate">متوسط</option><option value="flexible">انعطاف‌پذیر</option></SelectField>
          <InputField label="میانگین کالری فعلی، اختیاری" type="number" {...register('averageCalories')} />
          <InputField label="دور کمر (سانتی‌متر)، اختیاری" type="number" step="0.1" {...register('waistCm')} />
          <InputField label="درصد چربی تخمینی، اختیاری" type="number" step="0.1" {...register('bodyFatPercent')} />
          <label className="flex min-h-12 items-center gap-3 rounded-xl border border-stone-200 px-3"><input type="checkbox" className="h-5 w-5 accent-jade-700" {...register('ownsFoodScale')} /><span className="text-sm font-semibold">ترازوی غذا دارم</span></label>
          <label className="flex min-h-12 items-center gap-3 rounded-xl border border-stone-200 px-3"><input type="checkbox" className="h-5 w-5 accent-jade-700" {...register('mostlyFamilyMeals')} /><span className="text-sm font-semibold">بیشتر وعده‌ها خانوادگی‌اند</span></label>
        </div></section>

        <section><p className="eyebrow mb-1">۳ از ۴</p><h2 className="mb-4 text-xl font-black text-jade-800">غذاهای واقعی زندگی تو</h2><div className="grid gap-4 md:grid-cols-2">
          <TextareaField label="حساسیت‌های غذایی؛ اگر نداری خالی بگذار" {...register('allergies')} />
          <TextareaField label="غذاهایی که دوست نداری" {...register('dislikedFoods')} />
          <TextareaField label="محدودیت غذایی" {...register('dietaryRestrictions')} />
          <TextareaField label="غذاهای معمولاً موجود در خانه" placeholder="مثلاً برنج، مرغ، تخم‌مرغ، ماست" {...register('pantryFoods')} />
        </div><p className="mt-2 text-xs text-stone-500">موارد متعدد را با ویرگول جدا کن.</p></section>

        <section><p className="eyebrow mb-1">۴ از ۴</p><h2 className="mb-2 text-xl font-black text-jade-800">سلامت و ایمنی</h2><p className="mb-4 text-sm leading-7 text-stone-600">این پاسخ‌ها برای متوقف‌کردن پیشنهاد تغییر کالری در شرایط حساس استفاده می‌شوند؛ سُفره تشخیص پزشکی نمی‌دهد.</p><div className="grid gap-4 md:grid-cols-2">
          <TextareaField label="شرایط پزشکی شناخته‌شده" {...register('medicalConditions')} />
          <TextareaField label="داروهای مؤثر بر اشتها یا وزن" {...register('medications')} />
        </div><div className="mt-4 grid gap-3 md:grid-cols-3">
          {[['kidneyDisease','بیماری کلیوی'],['diabetes','دیابت'],['eatingDisorderHistory','سابقهٔ اختلال خوردن']].map(([name,label]) => <label key={name} className="flex min-h-12 items-center gap-3 rounded-xl border border-stone-200 px-3"><input type="checkbox" className="h-5 w-5 accent-jade-700" {...register(name as 'kidneyDisease' | 'diabetes' | 'eatingDisorderHistory')} /><span className="text-sm font-semibold">{label}</span></label>)}
        </div><label className="mt-5 flex items-start gap-3 rounded-xl bg-amber-50 p-4"><input type="checkbox" className="mt-1 h-5 w-5 accent-jade-700" {...register('disclaimerAccepted', { required: true })} /><span className="text-sm leading-7 text-amber-950">می‌دانم سُفره ابزار پزشکی نیست و محاسبات کالری تخمینی‌اند. تغییر هدف خودکار نیست و به تأیید من نیاز دارد.</span></label>{errors.disclaimerAccepted && <p className="mt-2 text-sm text-red-700" role="alert">برای ادامه این مورد را تأیید کن.</p>}</section>

        <button type="submit" disabled={isSubmitting} className="btn-primary w-full disabled:opacity-50">{isSubmitting ? 'در حال ذخیره…' : 'شروع با سُفره'}</button>
      </form>
    </div>
  </main>;
}
