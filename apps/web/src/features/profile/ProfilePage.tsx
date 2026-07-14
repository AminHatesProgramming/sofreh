import type { Profile } from '@sofreh/shared';
import { useRef, useState } from 'react';
import { Card } from '../../components/Card';
import { PageHeading } from '../../components/PageHeading';
import { createBackup, deleteAllLocalData, importBackup } from '../../db/backup';
import { formatNumber } from '../../lib/format';
import { TargetEditor } from './TargetEditor';

export function ProfilePage({ profile }: { profile: Profile }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState('');
  const notify = (value: string) => { setMessage(value); window.setTimeout(() => setMessage(''), 3000); };
  const download = async () => {
    const backup = await createBackup();
    const url = URL.createObjectURL(new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a'); link.href = url; link.download = `sofreh-backup-${backup.exportedAt.slice(0, 10)}.json`; link.click(); URL.revokeObjectURL(url);
    notify('فایل پشتیبان ساخته شد.');
  };
  const load = async (file: File) => {
    try {
      const input: unknown = JSON.parse(await file.text());
      if (!window.confirm('ورود این فایل جای داده‌های فعلی سُفره را می‌گیرد. ادامه می‌دهی؟')) return;
      await importBackup(input); notify('پشتیبان معتبر با موفقیت وارد شد.');
    } catch { notify('فایل پشتیبان معتبر سُفره نیست.'); }
  };
  const remove = async () => {
    if (!window.confirm('تمام داده‌های محلی سُفره از این مرورگر حذف شود؟ دادهٔ Amino تغییر نمی‌کند.')) return;
    await deleteAllLocalData(); window.location.reload();
  };
  const safetyActive = Object.values(profile.safetyFlags).some(Boolean);
  return <><PageHeading eyebrow="تنظیمات شخصی" title="پروفایل" description="اطلاعات تو روی همین دستگاه است. هدف‌ها را می‌توانی تغییر دهی و نسخهٔ پشتیبان بگیری." />
    <Card title="نمای کلی" className="mb-4"><dl className="grid grid-cols-2 gap-3 md:grid-cols-4"><div className="rounded-2xl bg-cream-200 p-3"><dt className="text-xs text-stone-500">وزن آغازین</dt><dd className="mt-1 font-black">{formatNumber(profile.currentWeightKg)} کیلوگرم</dd></div><div className="rounded-2xl bg-cream-200 p-3"><dt className="text-xs text-stone-500">قد</dt><dd className="mt-1 font-black">{formatNumber(profile.heightCm, true)} سانتی‌متر</dd></div><div className="rounded-2xl bg-cream-200 p-3"><dt className="text-xs text-stone-500">قدم معمول</dt><dd className="mt-1 font-black">{formatNumber(profile.averageSteps, true)}</dd></div><div className="rounded-2xl bg-cream-200 p-3"><dt className="text-xs text-stone-500">خواب معمول</dt><dd className="mt-1 font-black">{formatNumber(profile.sleepHours)} ساعت</dd></div></dl><p className="mt-4 text-sm leading-7 text-stone-600">هدف: کاهش تدریجی چربی با حفظ عملکرد باشگاه و تمرکز بر حفظ عضله. محدودهٔ انتخابی: {formatNumber(profile.targetLossMinPercent)} تا {formatNumber(profile.targetLossMaxPercent)} درصد وزن در هفته؛ این نرخ تضمین‌شده نیست.</p></Card>
    {safetyActive && <Card className="mb-4 border-amber-300 bg-amber-50" title="پیشنهادهای تنظیم متوقف‌اند"><p className="text-sm leading-7 text-amber-950">یک علامت ایمنی در پروفایل فعال است. سُفره هدف کالری را پیشنهاد نمی‌کند؛ پیش از تغییر معنی‌دار با پزشک یا متخصص تغذیهٔ واجد صلاحیت مشورت کن.</p></Card>}
    <Card title="هدف‌های روزانه" subtitle="نسخهٔ جدید از تاریخ امروز فعال می‌شود و سابقهٔ قبلی حفظ می‌گردد." className="mb-4"><TargetEditor profile={profile} onSaved={() => notify('هدف‌های جدید ذخیره شدند.')} /></Card>
    <Card title="غذا و شرایط خانه" className="mb-4"><dl className="space-y-3 text-sm"><div><dt className="font-bold text-jade-800">بودجه</dt><dd className="text-stone-600">{profile.budgetLevel === 'student' ? 'دانشجویی' : profile.budgetLevel}</dd></div><div><dt className="font-bold text-jade-800">وعده‌های خانوادگی</dt><dd className="text-stone-600">{profile.mostlyFamilyMeals ? 'بله؛ اندازه‌های خانگی در اولویت‌اند.' : 'خیر'}</dd></div><div><dt className="font-bold text-jade-800">مواد معمول خانه</dt><dd className="text-stone-600">{profile.pantryFoods.length ? profile.pantryFoods.join('، ') : 'هنوز ثبت نشده'}</dd></div></dl></Card>
    <Card title="پشتیبان و حریم خصوصی" subtitle="فایل خروجی ممکن است اطلاعات حساس تغذیه و سلامت داشته باشد؛ آن را امن نگه دار." className="mb-4"><div className="grid gap-3 md:grid-cols-2"><button type="button" className="btn-primary" onClick={() => void download()}>دریافت پشتیبان JSON</button><button type="button" className="btn-secondary" onClick={() => fileRef.current?.click()}>ورود پشتیبان معتبر</button><input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(event) => { const file = event.target.files?.[0]; if (file) void load(file); }} /></div></Card>
    <Card title="حذف داده"><p className="mb-4 text-sm leading-7 text-stone-600">تمام جدول‌های محلی سُفره پاک می‌شوند. این کار روی کلید و تاریخچهٔ Amino اثری ندارد.</p><button type="button" className="btn-danger w-full" onClick={() => void remove()}>حذف کامل داده‌های سُفره</button></Card>
    {message && <div className="toast" role="status">{message}</div>}
  </>;
}
