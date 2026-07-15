import type { DayType } from '@sofreh/core';
import { faPublic as fa, formatFa } from '@sofreh/i18n';
import type { AdviceCard } from '../schemas/advice';

export interface AdviceContext {
  hour: number;
  dayType: DayType;
  caloriesConsumed: number;
  calorieTarget: number;
  proteinConsumed: number;
  proteinTarget: number;
  fiberConsumed: number;
  dinnerPending: boolean;
}

export function deterministicAdvice(context: AdviceContext): AdviceCard[] {
  const cards: AdviceCard[] = [];
  const remainingCalories = context.calorieTarget - context.caloriesConsumed;
  const remainingProtein = context.proteinTarget - context.proteinConsumed;

  if (context.dayType !== 'rest' && context.hour < 17) cards.push({
    id: 'rule-training-fuel', titleFa: fa.advice.trainingFuelTitle,
    bodyFa: fa.advice.trainingFuelBody,
    whyFa: fa.advice.trainingFuelWhy, priority: 'medium', timing: 'preWorkout',
    relatedNutrients: ['protein', 'carbohydrates'], generatedBy: 'rule', confidence: 'high',
  });
  if (remainingProtein > 25 && context.hour >= 16) cards.push({
    id: 'rule-protein-gap', titleFa: fa.advice.proteinGapTitle,
    bodyFa: formatFa(fa.advice.proteinGapBody, [Math.round(remainingProtein)]),
    whyFa: fa.advice.proteinGapWhy, priority: 'high', timing: context.dinnerPending ? 'dinner' : 'evening',
    relatedNutrients: ['protein'], generatedBy: 'rule', confidence: 'high',
  });
  if (context.fiberConsumed < 15 && remainingCalories > 200 && context.hour >= 14) cards.push({
    id: 'rule-fiber', titleFa: fa.advice.fiberTitle,
    bodyFa: fa.advice.fiberBody,
    whyFa: fa.advice.fiberWhy, priority: 'low', timing: 'afternoon',
    relatedNutrients: ['fiber'], generatedBy: 'rule', confidence: 'medium',
  });
  if (remainingCalories < 0) cards.push({
    id: 'rule-over-target', titleFa: fa.advice.overTitle,
    bodyFa: fa.advice.overBody,
    whyFa: fa.advice.overWhy, priority: 'medium', timing: 'evening',
    relatedNutrients: ['calories'], generatedBy: 'rule', confidence: 'high',
  });
  if (cards.length === 0) cards.push({
    id: 'rule-steady', titleFa: fa.advice.steadyTitle,
    bodyFa: fa.advice.steadyBody,
    whyFa: fa.advice.steadyWhy, priority: 'low', timing: 'morning',
    relatedNutrients: [], generatedBy: 'rule', confidence: 'medium',
  });
  return cards.slice(0, 3);
}
