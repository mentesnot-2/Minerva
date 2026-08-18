import type { Decision, DecisionStatus } from "../domain/decision";
import { searchBy } from "../lib/search";

export function filterDecisions(items: Decision[], query: string, statuses: DecisionStatus[] = []): Decision[] {
  const filtered = statuses.length ? items.filter((item) => statuses.includes(item.status)) : items;
  return searchBy(filtered, query, (item) => `${item.title} ${item.context} ${item.outcome}`);
}
export function decisionsNeedingReview(items: Decision[]): Decision[] { return items.filter((item) => item.status === "review"); }
export function evidenceCoverage(item: Decision): number { return item.evidenceIds.length; }
