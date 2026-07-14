import type {
  AdviceCard,
  CustomFood,
  DailyTarget,
  FoodEntry,
  NutritionLabelDraft,
  PortionProfile,
  Profile,
  WeightLog,
  WeeklyCheckIn,
} from '@sofreh/shared';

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
  CustomFood, DailyTarget, FoodEntry, NutritionLabelDraft, PortionProfile,
  Profile, WeightLog, WeeklyCheckIn,
};
