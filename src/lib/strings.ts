export function pluralize(count: number, singular: string, plural = `${singular}s`): string { return `${count} ${count === 1 ? singular : plural}`; }
export function initials(name: string): string { return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase(); }
export function truncate(value: string, length: number): string { return value.length <= length ? value : `${value.slice(0, Math.max(0, length - 1)).trimEnd()}…`; }
