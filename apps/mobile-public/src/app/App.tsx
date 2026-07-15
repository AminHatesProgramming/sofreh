import { faPublic as fa } from '@sofreh/i18n';
import { useLiveQuery } from 'dexie-react-hooks';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';
import { db } from '../db/database';
import { PublicDashboard } from '../features/dashboard/PublicDashboard';
import { PublicFoodLog } from '../features/food/PublicFoodLog';
import { PublicGuidePage } from '../features/guide/PublicGuidePage';
import { PublicOnboarding } from '../features/onboarding/PublicOnboarding';
import { PublicProfile } from '../features/profile/PublicProfile';
import { PublicReportsPage } from '../features/reports/PublicReportsPage';
import { WorkoutPlanPage } from '../features/workout/WorkoutPlanPage';

export function App() {
  const profile = useLiveQuery(() => db.profiles.toCollection().first(), [], null);
  if (profile === null) return <main id="main-content" className="center-page" role="status">{fa.common.loading}</main>;
  if (!profile) return <><a className="skip-link" href="#main-content">{fa.common.skipToContent}</a><PublicOnboarding /></>;

  return <HashRouter><a className="skip-link" href="#main-content">{fa.common.skipToContent}</a><div className="app-shell"><main id="main-content" className="page-container"><Routes>
    <Route path="/" element={<PublicDashboard profile={profile} />} />
    <Route path="/food" element={<PublicFoodLog profile={profile} />} />
    <Route path="/guide" element={<PublicGuidePage profile={profile} />} />
    <Route path="/reports" element={<PublicReportsPage profile={profile} />} />
    <Route path="/workout" element={<WorkoutPlanPage />} />
    <Route path="/profile" element={<PublicProfile profile={profile} />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></main><BottomNav /></div></HashRouter>;
}
