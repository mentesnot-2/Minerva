export function minutesBetween(start: string | Date, end: string | Date): number { return Math.max(0, Math.round((new Date(end).getTime() - new Date(start).getTime()) / 60_000)); }
export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return [hours && `${hours}h`, remainder && `${remainder}m`].filter(Boolean).join(" ") || "0m";
}
