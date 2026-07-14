import { useLiveQuery } from 'dexie-react-hooks';
import { lazy, Suspense } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';
import { OfflineBadge } from '../components/OfflineBadge';
import { db } from '../db/database';
import { DashboardPage } from '../features/dashboard/DashboardPage';
import { OnboardingPage } from '../features/onboarding/OnboardingPage';

const FoodLogPage = lazy(() => import('../features/food/FoodLogPage').then((module) => ({ default: module.FoodLogPage })));
const AssistantPage = lazy(() => import('../features/assistant/AssistantPage').then((module) => ({ default: module.AssistantPage })));
const ReportsPage = lazy(() => import('../features/reports/ReportsPage').then((module) => ({ default: module.ReportsPage })));
const ProfilePage = lazy(() => import('../features/profile/ProfilePage').then((module) => ({ default: module.ProfilePage })));

export function App() {
  const profile = useLiveQuery(() => db.profiles.toCollection().first(), [], null);
  if (profile === null) return <div className="flex min-h-screen items-center justify-center" role="status">در حال آماده‌سازی سُفره…</div>;
  if (!profile) return <OnboardingPage />;

  return <HashRouter><div className="app-shell"><main id="main-content" className="page-container"><OfflineBadge /><Suspense fallback={<div className="surface p-8 text-center" role="status">در حال بازکردن صفحه…</div>}><Routes>
    <Route path="/" element={<DashboardPage profile={profile} />} />
    <Route path="/log" element={<FoodLogPage profile={profile} />} />
    <Route path="/assistant" element={<AssistantPage profile={profile} />} />
    <Route path="/reports" element={<ReportsPage profile={profile} />} />
    <Route path="/profile" element={<ProfilePage profile={profile} />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></Suspense></main><BottomNav /></div></HashRouter>;
}
