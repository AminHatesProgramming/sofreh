import type { AdviceCard, WeightLog, WeeklyCheckIn } from '@sofreh/coaching';
import type { DailyTarget, Profile } from '@sofreh/core';
import type { CustomFood, FoodEntry, NutritionLabelDraft, PortionProfile } from '@sofreh/nutrition';

export interface StoredRecord {
  id: string;
  createdAt: string;
  updatedAt: string;
  [key: string]: unknown;
}

export interface SettingRecord extends StoredRecord {
  key: string;
  value: unknown;
}

export interface DailyLogRecord extends StoredRecord {
  localDate: string;
  waterMl: number;
  meaningfullyLogged: boolean;
}

export interface AdviceRecord extends StoredRecord, AdviceCard {
  localDate: string;
}

export type {
  CustomFood,
  DailyTarget,
  FoodEntry,
  NutritionLabelDraft,
  PortionProfile,
  Profile,
  WeightLog,
  WeeklyCheckIn,
};
