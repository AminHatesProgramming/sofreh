import type { PropsWithChildren, ReactNode } from 'react';

interface CardProps extends PropsWithChildren { title?: string; subtitle?: string; action?: ReactNode; className?: string }

export function Card({ title, subtitle, action, className = '', children }: CardProps) {
  return (
    <section className={`surface p-4 md:p-5 ${className}`}>
      {(title || action) && <div className="mb-4 flex items-start justify-between gap-3">
        <div>{title && <h2 className="text-base font-extrabold text-ink">{title}</h2>}{subtitle && <p className="mt-1 text-xs leading-6 text-stone-500">{subtitle}</p>}</div>
        {action}
      </div>}
      {children}
    </section>
  );
}
