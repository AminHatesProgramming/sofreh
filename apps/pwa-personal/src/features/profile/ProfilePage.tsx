import { fa } from "@sofreh/i18n";
import type { Profile } from '@sofreh/core';
import { useRef, useState } from 'react';
import { Card } from '../../components/Card';
import { PageHeading } from '../../components/PageHeading';
import { createBackup, deleteAllLocalData, importBackup } from '../../db/backup';
import { formatNumber } from '../../lib/format';
import { TargetEditor } from './TargetEditor';
export function ProfilePage({ profile }: {
    profile: Profile;
}) {
    const fileRef = useRef<HTMLInputElement>(null);
    const [message, setMessage] = useState('');
    const notify = (value: string) => { setMessage(value); window.setTimeout(() => setMessage(''), 3000); };
    const download = async () => {
        const backup = await createBackup();
        const url = URL.createObjectURL(new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' }));
        const link = document.createElement('a');
        link.href = url;
        link.download = `sofreh-backup-${backup.exportedAt.slice(0, 10)}.json`;
        link.click();
        URL.revokeObjectURL(url);
        notify(fa.personalGenerated.profilepage_202);
    };
    const load = async (file: File) => {
        try {
            const input: unknown = JSON.parse(await file.text());
            if (!window.confirm(fa.personalGenerated.profilepage_203))
                return;
            await importBackup(input);
            notify(fa.personalGenerated.profilepage_204);
        }
        catch {
            notify(fa.personalGenerated.profilepage_205);
        }
    };
    const remove = async () => {
        if (!window.confirm(fa.personalGenerated.profilepage_206))
            return;
        await deleteAllLocalData();
        window.location.reload();
    };
    const safetyActive = Object.values(profile.safetyFlags).some(Boolean);
    return <><PageHeading eyebrow={fa.personalGenerated.profilepage_207} title={fa.personalGenerated.bottomnav_7} description={fa.personalGenerated.profilepage_208}/>
    <Card title={fa.personalGenerated.profilepage_209} className="mb-4"><dl className="grid grid-cols-2 gap-3 md:grid-cols-4"><div className="rounded-2xl bg-cream-200 p-3"><dt className="text-xs text-stone-500">{fa.personalGenerated.profilepage_210}</dt><dd className="mt-1 font-black">{formatNumber(profile.currentWeightKg)}{fa.personalGenerated.profilepage_211}</dd></div><div className="rounded-2xl bg-cream-200 p-3"><dt className="text-xs text-stone-500">{fa.personalGenerated.profilepage_212}</dt><dd className="mt-1 font-black">{formatNumber(profile.heightCm, true)}{fa.personalGenerated.profilepage_213}</dd></div><div className="rounded-2xl bg-cream-200 p-3"><dt className="text-xs text-stone-500">{fa.personalGenerated.profilepage_214}</dt><dd className="mt-1 font-black">{formatNumber(profile.averageSteps, true)}</dd></div><div className="rounded-2xl bg-cream-200 p-3"><dt className="text-xs text-stone-500">{fa.personalGenerated.profilepage_215}</dt><dd className="mt-1 font-black">{formatNumber(profile.sleepHours)}{fa.personalGenerated.profilepage_216}</dd></div></dl><p className="mt-4 text-sm leading-7 text-stone-600">{fa.personalGenerated.profilepage_217}{formatNumber(profile.targetLossMinPercent)}{fa.personalGenerated.profilepage_218}{formatNumber(profile.targetLossMaxPercent)}{fa.personalGenerated.profilepage_219}</p></Card>
    {safetyActive && <Card className="mb-4 border-amber-300 bg-amber-50" title={fa.personalGenerated.profilepage_220}><p className="text-sm leading-7 text-amber-950">{fa.personalGenerated.profilepage_221}</p></Card>}
    <Card title={fa.personalGenerated.profilepage_222} subtitle={fa.personalGenerated.profilepage_223} className="mb-4"><TargetEditor profile={profile} onSaved={() => notify(fa.personalGenerated.profilepage_224)}/></Card>
    <Card title={fa.personalGenerated.profilepage_225} className="mb-4"><dl className="space-y-3 text-sm"><div><dt className="font-bold text-jade-800">{fa.personalGenerated.profilepage_226}</dt><dd className="text-stone-600">{profile.budgetLevel === 'student' ? fa.personalGenerated.onboardingpage_175 : profile.budgetLevel}</dd></div><div><dt className="font-bold text-jade-800">{fa.personalGenerated.profilepage_227}</dt><dd className="text-stone-600">{profile.mostlyFamilyMeals ? fa.personalGenerated.profilepage_228 : fa.personalGenerated.profilepage_229}</dd></div><div><dt className="font-bold text-jade-800">{fa.personalGenerated.profilepage_230}</dt><dd className="text-stone-600">{profile.pantryFoods.length ? profile.pantryFoods.join(fa.personalGenerated.profilepage_231) : fa.personalGenerated.profilepage_232}</dd></div></dl></Card>
    <Card title={fa.personalGenerated.profilepage_233} subtitle={fa.personalGenerated.profilepage_234} className="mb-4"><div className="grid gap-3 md:grid-cols-2"><button type="button" className="btn-primary" onClick={() => void download()}>{fa.personalGenerated.profilepage_235}</button><button type="button" className="btn-secondary" onClick={() => fileRef.current?.click()}>{fa.personalGenerated.profilepage_236}</button><input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(event) => { const file = event.target.files?.[0]; if (file)
        void load(file); }}/></div></Card>
    <Card title={fa.personalGenerated.profilepage_237}><p className="mb-4 text-sm leading-7 text-stone-600">{fa.personalGenerated.profilepage_238}</p><button type="button" className="btn-danger w-full" onClick={() => void remove()}>{fa.personalGenerated.profilepage_239}</button></Card>
    {message && <div className="toast" role="status">{message}</div>}
  </>;
}
