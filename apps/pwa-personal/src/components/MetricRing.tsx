import { fa, formatFa } from "@sofreh/i18n";
import { formatNumber } from '../lib/format';
export function MetricRing({ value, target, label, unit, color = '#0f4c3a' }: {
    value: number;
    target: number;
    label: string;
    unit: string;
    color?: string;
}) {
    const percent = Math.max(0, Math.min(100, target > 0 ? (value / target) * 100 : 0));
    return <div className="relative mx-auto h-40 w-40" role="img" aria-label={formatFa(fa.personalGenerated.metricring_9, [label, formatNumber(value), formatNumber(target), unit])}>
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      <circle className="metric-track" cx="60" cy="60" r="49"/>
      <circle className="metric-value" cx="60" cy="60" r="49" stroke={color} strokeDasharray={`${percent * 3.078} 307.8`}/>
    </svg>
    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
      <span className="text-2xl font-black text-ink">{formatNumber(value, true)}</span>
      <span className="text-[11px] text-stone-500">{fa.personalGenerated.metricring_10}{formatNumber(target, true)} {unit}</span>
      <span className="mt-1 text-xs font-bold text-jade-600">{label}</span>
    </div>
  </div>;
}
