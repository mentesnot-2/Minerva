const day = 86_400_000;

export function startOfDay(value: string | Date): Date {
  const date = new Date(value);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function differenceInDays(left: string | Date, right: string | Date): number {
  return Math.round((startOfDay(left).getTime() - startOfDay(right).getTime()) / day);
}

export function isOverdue(dueDate: string | undefined, now = new Date()): boolean {
  return Boolean(dueDate && startOfDay(dueDate) < startOfDay(now));
}
