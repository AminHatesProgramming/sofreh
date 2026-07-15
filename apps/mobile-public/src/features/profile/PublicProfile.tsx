import type { Profile } from '@sofreh/core';
import { createBackup, deleteAllLocalData, importBackup } from '@sofreh/data';
import { faPublic as fa } from '@sofreh/i18n';
import { Card, Field, PageHeading } from '@sofreh/ui';
import { useState } from 'react';
import { db } from '../../db/database';

export function PublicProfile({ profile }: { profile: Profile }) {
  const [message, setMessage] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const updateDigits = async (digitPreference: 'persian' | 'latin') => {
    await db.profiles.update(profile.id, { digitPreference, updatedAt: new Date().toISOString() });
    setMessage(fa.profile.saved);
  };
  const exportData = async () => {
    const backup = await createBackup(db, 'public');
    const blob = new Blob([JSON.stringify(backup)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url; anchor.download = `sofreh-public-${new Date().toISOString().slice(0, 10)}.json`; anchor.click();
    URL.revokeObjectURL(url);
  };
  const importData = async (file: File | undefined) => {
    if (!file) return;
    try {
      await importBackup(db, JSON.parse(await file.text()), 'public');
      setMessage(fa.profile.saved);
    } catch {
      setMessage(fa.profile.invalidBackup);
    }
  };
  const deleteData = async () => {
    if (!confirmed) return;
    await deleteAllLocalData(db);
  };

  return <div className="stack-xl"><PageHeading title={fa.profile.title} description={fa.profile.description} />
    <Card className="stack"><Field label={fa.profile.digits}><select value={profile.digitPreference} onChange={(event) => updateDigits(event.target.value as 'persian' | 'latin')}><option value="persian">{fa.profile.persianDigits}</option><option value="latin">{fa.profile.latinDigits}</option></select></Field><p>{fa.privacy.localFirst}</p><p>{fa.privacy.aiConsent}</p></Card>
    <Card className="stack"><button className="secondary-button" type="button" onClick={exportData}>{fa.profile.export}</button><label className="secondary-button file-button">{fa.profile.import}<input type="file" accept="application/json" onChange={(event) => importData(event.target.files?.[0])} /></label></Card>
    <Card className="stack danger-zone"><h2>{fa.profile.deleteAll}</h2><p>{fa.profile.deleteWarning}</p><label className="check-row"><input type="checkbox" checked={confirmed} onChange={(event) => setConfirmed(event.target.checked)} /><span>{fa.profile.confirmDelete}</span></label><button className="danger-button" type="button" disabled={!confirmed} onClick={deleteData}>{fa.profile.deleteAll}</button></Card>
    {message ? <p className="success" role="status">{message}</p> : null}
  </div>;
}
