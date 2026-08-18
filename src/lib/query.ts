export function parseQuery(query: string): string[] {
  return query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
}

export function includesEveryToken(value: string, tokens: string[]): boolean {
  const haystack = value.toLocaleLowerCase();
  return tokens.every((token) => haystack.includes(token));
}
