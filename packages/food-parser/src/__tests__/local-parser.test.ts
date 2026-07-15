import { describe, expect, it } from 'vitest';
import { parseLocalFoodText } from '../index';

describe('local Persian food parser', () => {
  it('extracts multiple household portions as confirmation-required drafts', () => {
    const items = parseLocalFoodText('دو کفگیر برنج و یک تکه مرغ خوردم');
    expect(items).toHaveLength(2);
    expect(items[0]).toMatchObject({ quantity: 2, unit: 'کفگیر', normalizedNameFa: 'برنج', needsConfirmation: true, parserSource: 'local' });
    expect(items[1]).toMatchObject({ quantity: 1, unit: 'تکه', needsConfirmation: true });
  });
  it('marks unknown units low confidence', () => {
    expect(parseLocalFoodText('مقداری آش')[0]).toMatchObject({ parserConfidence: 'low', unit: 'وعده' });
  });
  it('recognizes a modifier and preparation', () => {
    expect(parseLocalFoodText('یک کفگیر بزرگ برنج کته')[0]).toMatchObject({ portionModifier: 'بزرگ', preparation: 'کته' });
  });
});
