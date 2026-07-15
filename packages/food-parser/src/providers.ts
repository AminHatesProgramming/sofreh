import type { AdviceCard, CalorieRecommendation, CalibrationEvidence } from '@sofreh/coaching';
import type { ParsedFoodItem, ResolvedFood } from '@sofreh/nutrition';

export interface FoodParserProvider { parse(text: string): Promise<ParsedFoodItem[]> }
export interface NutritionDatabaseProvider { search(query: string): Promise<ResolvedFood[]> }
export interface AdviceLanguageProvider { phrase(cards: AdviceCard[]): Promise<AdviceCard[]> }
export interface WorkoutIntegrationProvider { readToday(): Promise<unknown | null> }
export interface CalorieCalibrationStrategy { recommend(evidence: CalibrationEvidence): CalorieRecommendation }
