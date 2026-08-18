import { clamp } from "../lib/clamp";
export function Progress({ value, label }: { value: number; label: string }) { const safe = clamp(value,0,100); return <div className="progress" aria-label={`${label}: ${safe}%`} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={safe}><span style={{ width:`${safe}%` }} /></div>; }
