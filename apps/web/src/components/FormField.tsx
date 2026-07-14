import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';

export function InputField({ label, error, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string | undefined }) {
  return <label><span className="label">{label}</span><input className="field" {...props} />{error && <span className="mt-1 block text-xs text-red-700" role="alert">{error}</span>}</label>;
}

export function SelectField({ label, children, ...props }: SelectHTMLAttributes<HTMLSelectElement> & { label: string }) {
  return <label><span className="label">{label}</span><select className="field" {...props}>{children}</select></label>;
}

export function TextareaField({ label, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }) {
  return <label><span className="label">{label}</span><textarea className="field min-h-24 resize-y" {...props} /></label>;
}
