import Dexie, { type EntityTable, type Table } from 'dexie';
import type {
  AdviceRecord,
  CustomFood,
  DailyLogRecord,
  DailyTarget,
  FoodEntry,
  NutritionLabelDraft,
  PortionProfile,
  Profile,
  SettingRecord,
  StoredRecord,
  WeightLog,
  WeeklyCheckIn,
} from './types';

export const databaseStores = {
  profiles: 'id, onboardingCompletedAt, updatedAt',
  settings: 'id, &key, updatedAt',
  dailyTargets: 'id, profileId, dayType, activeFrom, updatedAt',
  dailyLogs: 'id, &localDate, meaningfullyLogged, updatedAt',
  foodEntries: 'id, localDate, mealType, foodId, source, createdAt, [localDate+mealType]',
  customFoods: 'id, nameFa, brand, updatedAt',
  foodAliases: 'id, alias, foodId, updatedAt',
  portionProfiles: 'id, foodId, unit, [foodId+unit], updatedAt',
  favoriteFoods: 'id, foodId, updatedAt',
  favoriteMeals: 'id, nameFa, updatedAt',
  recipes: 'id, nameFa, updatedAt',
  recipeIngredients: 'id, recipeId, foodId, updatedAt',
  pantryItems: 'id, foodId, nameFa, updatedAt',
  weightLogs: 'id, localDate, officialWeekly, createdAt',
  waistLogs: 'id, localDate, createdAt',
  weeklyCheckIns: 'id, localDate, createdAt',
  calibrationSnapshots: 'id, localDate, createdAt',
  workoutImports: 'id, &fingerprint, localDate, createdAt',
  performanceSnapshots: 'id, exerciseId, localDate, createdAt',
  adviceCards: 'id, localDate, priority, expiresAt, createdAt',
  adviceFeedback: 'id, adviceId, createdAt',
  assistantDrafts: 'id, localDate, createdAt',
  nutritionLabelDrafts: 'id, confirmed, createdAt',
  apiCache: 'id, &cacheKey, expiresAt',
  syncQueue: 'id, status, createdAt',
  notifications: 'id, type, enabled, updatedAt',
} as const;

export class SofrehDatabase extends Dexie {
  profiles!: EntityTable<Profile, 'id'>;
  settings!: EntityTable<SettingRecord, 'id'>;
  dailyTargets!: EntityTable<DailyTarget, 'id'>;
  dailyLogs!: EntityTable<DailyLogRecord, 'id'>;
  foodEntries!: EntityTable<FoodEntry, 'id'>;
  customFoods!: EntityTable<CustomFood, 'id'>;
  foodAliases!: Table<StoredRecord, string>;
  portionProfiles!: EntityTable<PortionProfile, 'id'>;
  favoriteFoods!: Table<StoredRecord, string>;
  favoriteMeals!: Table<StoredRecord, string>;
  recipes!: Table<StoredRecord, string>;
  recipeIngredients!: Table<StoredRecord, string>;
  pantryItems!: Table<StoredRecord, string>;
  weightLogs!: EntityTable<WeightLog, 'id'>;
  waistLogs!: Table<StoredRecord, string>;
  weeklyCheckIns!: EntityTable<WeeklyCheckIn, 'id'>;
  calibrationSnapshots!: Table<StoredRecord, string>;
  workoutImports!: Table<StoredRecord, string>;
  performanceSnapshots!: Table<StoredRecord, string>;
  adviceCards!: EntityTable<AdviceRecord, 'id'>;
  adviceFeedback!: Table<StoredRecord, string>;
  assistantDrafts!: Table<StoredRecord, string>;
  nutritionLabelDrafts!: EntityTable<NutritionLabelDraft, 'id'>;
  apiCache!: Table<StoredRecord, string>;
  syncQueue!: Table<StoredRecord, string>;
  notifications!: Table<StoredRecord, string>;

  constructor(name: string) {
    super(name);
    this.version(1).stores(databaseStores);
  }
}

export function createSofrehDatabase(name: string): SofrehDatabase {
  return new SofrehDatabase(name);
}
