const digitMap: Record<string, string> = {
  '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4',
  '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9',
  '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4',
  '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9',
};

const boundary = (token: string) => new RegExp(`(?<![\\p{L}\\p{N}])(?:${token})(?![\\p{L}\\p{N}])`, 'gu');
const colloquialNumbers: Array<[RegExp, string]> = [
  [boundary('یک[ ]?چهارم|ربع'), '0.25'],
  [boundary('یک[ ]?سوم'), '0.333'],
  [boundary('نیم|نصف'), '0.5'],
  [boundary('یه|یدونه|یک'), '1'],
  [boundary('دوتا|دو'), '2'],
  [boundary('سه[ ]?تا|سه'), '3'],
  [boundary('چهار'), '4'],
  [boundary('پنج'), '5'],
];

export function normalizeDigits(value: string): string {
  return value.replace(/[۰-۹٠-٩]/g, (digit) => digitMap[digit] ?? digit);
}

export function normalizePersianText(value: string): string {
  let result = normalizeDigits(value)
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/ۀ/g, 'ه')
    .replace(/ة/g, 'ه')
    .replace(/ـ/g, '')
    .replace(/[\u200c\s]+/g, ' ')
    .trim();
  for (const [pattern, replacement] of colloquialNumbers) result = result.replace(pattern, replacement);
  return result;
}

export function parsePersianNumber(value: string): number | null {
  const normalized = normalizePersianText(value).replace(',', '.');
  const fraction = normalized.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/);
  if (fraction) {
    const numerator = Number(fraction[1]);
    const denominator = Number(fraction[2]);
    return denominator === 0 ? null : numerator / denominator;
  }
  const result = Number(normalized);
  return Number.isFinite(result) ? result : null;
}

export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)] ?? digit);
}
