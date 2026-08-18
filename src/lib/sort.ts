export type SortDirection = "asc" | "desc";

export function compareValues(left: string | number, right: string | number, direction: SortDirection): number {
  const result = typeof left === "number" && typeof right === "number" ? left - right : String(left).localeCompare(String(right));
  return direction === "asc" ? result : -result;
}

export function sortBy<T>(items: T[], value: (item: T) => string | number, direction: SortDirection = "asc"): T[] {
  return [...items].sort((left, right) => compareValues(value(left), value(right), direction));
}
