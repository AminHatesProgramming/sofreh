import type { AdviceCard } from '../schemas/advice';
import type { DayType } from '../schemas/profile';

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
    id: 'rule-training-fuel', titleFa: 'سوخت تمرین امروز',
    bodyFa: 'یک تا سه ساعت پیش از تمرین، یک وعدهٔ قابل‌هضم با پروتئین و کربوهیدرات متناسب انتخاب کن. اگر کمتر از یک ساعت مانده، گزینهٔ کوچک‌تر بهتر تحمل می‌شود.',
    whyFa: 'تمرین امروز در برنامه است و زمان‌بندی وعده می‌تواند به انرژی جلسه کمک کند.', priority: 'medium', timing: 'preWorkout',
    relatedNutrients: ['protein', 'carbohydrates'], generatedBy: 'rule', confidence: 'high',
  });
  if (remainingProtein > 25 && context.hour >= 16) cards.push({
    id: 'rule-protein-gap', titleFa: 'فاصلهٔ پروتئین باقی مانده',
    bodyFa: `هنوز حدود ${Math.round(remainingProtein)} گرم تا هدف پروتئین فاصله داری. وعدهٔ بعدی را با یک منبع پروتئین واقع‌بینانه شروع کن؛ لازم نیست همهٔ فاصله را در یک وعده جبران کنی.`,
    whyFa: 'پروتئین امروز نسبت به هدف تأییدشده پایین‌تر است.', priority: 'high', timing: context.dinnerPending ? 'dinner' : 'evening',
    relatedNutrients: ['protein'], generatedBy: 'rule', confidence: 'high',
  });
  if (context.fiberConsumed < 15 && remainingCalories > 200 && context.hour >= 14) cards.push({
    id: 'rule-fiber', titleFa: 'جای کمی برای فیبر',
    bodyFa: 'میوه، سبزی یا حبوبات می‌تواند انتخاب مناسبی برای وعده‌های باقی‌مانده باشد؛ مقدار را با تحمل گوارشی و زمان تمرین هماهنگ کن.',
    whyFa: 'فیبر ثبت‌شده پایین است و هنوز ظرفیت انرژی روز باقی مانده.', priority: 'low', timing: 'afternoon',
    relatedNutrients: ['fiber'], generatedBy: 'rule', confidence: 'medium',
  });
  if (remainingCalories < 0) cards.push({
    id: 'rule-over-target', titleFa: 'ثبت را ادامه بده',
    bodyFa: 'انرژی ثبت‌شده از هدف امروز عبور کرده است. چیزی را حذف یا پنهان نکن؛ ثبت دقیق‌تر از یک روز بی‌نقص ارزشمندتر است و فردا هم وعده‌ها را عادی ادامه بده.',
    whyFa: 'جمع امروز بالاتر از هدف تنظیم‌شده است؛ این یک برچسب پزشکی یا قضاوت نیست.', priority: 'medium', timing: 'evening',
    relatedNutrients: ['calories'], generatedBy: 'rule', confidence: 'high',
  });
  if (cards.length === 0) cards.push({
    id: 'rule-steady', titleFa: 'مسیر امروز روشن است',
    bodyFa: 'وعده‌ها را همان‌طور که واقعاً می‌خوری ثبت کن و برای اندازه‌های خانگی از تخمین قابل‌اصلاح استفاده کن.',
    whyFa: 'فعلاً هشدار یا شکاف مهمی در دادهٔ ثبت‌شده دیده نمی‌شود.', priority: 'low', timing: 'morning',
    relatedNutrients: [], generatedBy: 'rule', confidence: 'medium',
  });
  return cards.slice(0, 3);
}
