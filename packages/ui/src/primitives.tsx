import type { ComponentPropsWithoutRef, PropsWithChildren, ReactNode } from 'react';

export function Card({ className = '', ...props }: ComponentPropsWithoutRef<'section'>) {
  return <section className={`card ${className}`.trim()} {...props} />;
}

export function Field({ label, hint, children }: PropsWithChildren<{ label: string; hint?: string }>) {
  return <label className="field"><span>{label}</span>{children}{hint ? <small>{hint}</small> : null}</label>;
}

export function PageHeading({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return <header className="page-heading"><div><h1>{title}</h1>{description ? <p>{description}</p> : null}</div>{action}</header>;
}

export function ProgressBar({ value, max, label }: { value: number; max: number; label: string }) {
  const percent = Math.min(100, Math.max(0, max > 0 ? value / max * 100 : 0));
  return <div className="progress" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} role="progressbar"><span style={{ width: `${percent}%` }} /></div>;
}
