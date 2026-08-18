import { includesEveryToken, parseQuery } from "./query";

export function searchBy<T>(items: T[], query: string, text: (item: T) => string): T[] {
  const tokens = parseQuery(query);
  return tokens.length ? items.filter((item) => includesEveryToken(text(item), tokens)) : items;
}
