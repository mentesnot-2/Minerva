import type { SelectHTMLAttributes } from "react";
interface Option { value: string; label: string; }
export function SelectField({ label, options, ...props }: SelectHTMLAttributes<HTMLSelectElement> & { label: string; options: Option[] }) { return <label className="select-field"><span>{label}</span><select {...props}>{options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>; }
