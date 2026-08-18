export function setSearchParam(url: string, key: string, value?: string): string {
  const result = new URL(url, "https://minerva.local");
  value ? result.searchParams.set(key, value) : result.searchParams.delete(key);
  return `${result.pathname}${result.search}${result.hash}`;
}
