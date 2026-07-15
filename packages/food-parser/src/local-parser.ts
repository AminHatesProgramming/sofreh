import type { ParsedFoodItem } from '@sofreh/nutrition';
import { faPublic as fa } from '@sofreh/i18n';
import { normalizePersianText, parsePersianNumber } from './normalize';

const units = [
  'قاشق غذاخوری', 'قاشق چای خوری', 'کیلوگرم', 'میلی لیتر', 'کف دست', 'کفگیر', 'مشت',
  'پیاله', 'کاسه', 'بشقاب', 'لیوان', 'استکان', 'فنجان', 'ملاقه', 'تکه', 'عدد', 'برش',
  'بسته', 'پیمانه', 'اسکوپ', 'سیخ', 'ران', 'سینه', 'لقمه', 'گرم', 'لیتر',
];

const modifiers = ['کوچک', 'متوسط', 'بزرگ', 'معمولی', 'پر', 'سرپر', 'سرخالی', 'کم', 'زیاد', 'نازک', 'ضخیم'];
const preparations = ['خام', 'پخته', 'آبکش', 'کته', 'سرخ شده', 'کبابی', 'آب پز', 'بخارپز', 'تنوری'];

export function parseLocalFoodText(text: string): ParsedFoodItem[] {
  const normalized = normalizePersianText(text);
  const segments = normalized.split(/\s+(?:و|با)\s+|،|,/).filter(Boolean);
  return segments.map((segment) => {
    const numberMatch = segment.match(/(?:^|\s)(\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?)(?:\s|$)/);
    const quantity = numberMatch ? (parsePersianNumber(numberMatch[1] ?? '') ?? 1) : 1;
    const unit = units.find((candidate) => segment.includes(candidate)) ?? 'وعده';
    const portionModifier = modifiers.find((candidate) => segment.includes(candidate));
    const preparation = preparations.find((candidate) => segment.includes(candidate));
    const name = segment
      .replace(numberMatch?.[0] ?? '', ' ')
      .replace(unit, ' ')
      .replace(portionModifier ?? '', ' ')
      .replace(preparation ?? '', ' ')
      .replace(/\s+/g, ' ')
      .trim();
    return {
      originalText: segment,
      normalizedNameFa: name || segment,
      quantity,
      unit,
      ...(portionModifier ? { portionModifier } : {}),
      ...(preparation ? { preparation } : {}),
      parserConfidence: unit === 'وعده' ? 'low' : 'medium',
      needsConfirmation: true,
      assumptionsFa: [fa.parser.confirmAmount],
      warningsFa: unit === 'وعده' ? [fa.parser.unitMissing] : [],
      candidateFoodIds: [],
      parserSource: 'local',
    } satisfies ParsedFoodItem;
  });
}
