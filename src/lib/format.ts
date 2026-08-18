const compactNumber = new Intl.NumberFormat("en", { notation:"compact", maximumFractionDigits:1 });
const shortDate = new Intl.DateTimeFormat("en", { month:"short", day:"numeric", year:"numeric" });
const relative = new Intl.RelativeTimeFormat("en", { numeric:"auto" });

export function formatCompactNumber(value: number): string { return compactNumber.format(value); }
export function formatDate(value: string | Date): string { return shortDate.format(new Date(value)); }
export function formatPercent(value: number): string { return `${Math.round(value)}%`; }
export function formatRelativeDays(days: number): string { return relative.format(days, "day"); }
