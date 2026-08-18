export function setSearchParam(url: string, key: string, value?: string): string {
  const result = new URL(url, "https://minerva.local");
  if (value) result.searchParams.set(key, value);
  else result.searchParams.delete(key);
  return `${result.pathname}${result.search}${result.hash}`;
}
