import type { AdviceCard } from './schemas/advice';
import type { CalorieRecommendation, CalibrationEvidence } from './schemas/calibration';
import type { ParsedFoodItem, ResolvedFood } from './schemas/food';

export interface FoodParserProvider { parse(text: string): Promise<ParsedFoodItem[]> }
export interface NutritionDatabaseProvider { search(query: string): Promise<ResolvedFood[]> }
export interface AdviceLanguageProvider { phrase(cards: AdviceCard[]): Promise<AdviceCard[]> }
export interface WorkoutIntegrationProvider { readToday(): Promise<unknown | null> }
export interface CalorieCalibrationStrategy { recommend(evidence: CalibrationEvidence): CalorieRecommendation }
