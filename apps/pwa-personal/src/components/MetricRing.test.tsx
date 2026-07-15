import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MetricRing } from './MetricRing';

describe('MetricRing', () => {
  it('exposes the metric in an accessible label', () => {
    render(<MetricRing value={120} target={170} label="پروتئین" unit="گرم" />);
    expect(screen.getByRole('img', { name: /پروتئین/ })).toHaveAttribute('aria-label', expect.stringContaining('۱۲۰'));
  });
});
