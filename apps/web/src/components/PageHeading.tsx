import type { ReactNode } from 'react';

export function PageHeading({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description?: string; action?: ReactNode }) {
  return <header className="mb-6 flex items-start justify-between gap-4">
    <div>{eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}<h1 className="text-2xl font-black tracking-tight text-jade-800 md:text-3xl">{title}</h1>{description && <p className="mt-2 max-w-2xl text-sm leading-7 text-stone-600">{description}</p>}</div>
    {action}
  </header>;
}
