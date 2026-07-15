import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import indexHtml from '../../index.html?raw';
import { BottomNav } from '../components/BottomNav';

describe('قرارداد فارسی و راست‌به‌چپ نسخهٔ شخصی', () => {
  it('سند اصلی فارسی و راست‌به‌چپ است', () => {
    expect(indexHtml).toMatch(/<html\s+lang="fa"\s+dir="rtl">/u);
  });

  it('منوی اصلی متن انگلیسی نمایش نمی‌دهد', () => {
    render(<MemoryRouter><BottomNav /></MemoryRouter>);
    const text = screen.getByRole('navigation').textContent ?? '';
    expect(text).toMatch(/[\u0600-\u06ff]/u);
    expect(text).not.toMatch(/[A-Za-z]/u);
  });

  it('متن نمایشی در مؤلفه‌ها پراکنده نشده است', () => {
    const sources = import.meta.glob('../**/*.tsx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
    const offenders = Object.entries(sources)
      .filter(([path]) => !path.includes('.test.'))
      .filter(([, source]) => />[^<>{\n]*[\u0600-\u06ff][^<>{\n]*</u.test(source))
      .map(([path]) => path);
    expect(offenders).toEqual([]);
  });
});
