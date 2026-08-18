import type { ButtonHTMLAttributes } from "react";

export function FilterChip({ selected = false, children, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean }) {
  return <button type="button" className={`filter-chip${selected ? " selected" : ""}`} aria-pressed={selected} {...props}>{children}</button>;
}
