import type { DayType } from '@sofreh/core';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UiState {
  dayOverrides: Record<string, DayType>;
  setDayOverride: (localDate: string, value: DayType) => void;
  clearDayOverride: (localDate: string) => void;
}

export const useUiStore = create<UiState>()(persist(
  (set) => ({
    dayOverrides: {},
    setDayOverride: (localDate, value) => set((state) => ({ dayOverrides: { ...state.dayOverrides, [localDate]: value } })),
    clearDayOverride: (localDate) => set((state) => {
      const next = { ...state.dayOverrides };
      delete next[localDate];
      return { dayOverrides: next };
    }),
  }),
  { name: 'sofreh-personal:ui-v1' },
));
