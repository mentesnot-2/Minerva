import type { InputHTMLAttributes } from "react";

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> { label: string; hint?: string; error?: string; }
export function Field({ label, hint, error, id, ...props }: FieldProps) {
  const fieldId = id ?? `field-${label.toLowerCase().replace(/\s+/g,"-")}`; const detailId = `${fieldId}-detail`;
  return <label className="field" htmlFor={fieldId}><span>{label}</span><input id={fieldId} aria-invalid={Boolean(error)} aria-describedby={hint || error ? detailId : undefined} {...props} />{(error || hint) && <small id={detailId} className={error ? "field-error" : undefined}>{error ?? hint}</small>}</label>;
}
