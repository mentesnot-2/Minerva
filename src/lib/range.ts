export function range(start: number, end: number): number[] {
  const length = Math.max(0, end - start);
  return Array.from({ length }, (_, index) => start + index);
}
