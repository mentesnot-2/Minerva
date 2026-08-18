import type { Evidence, EvidenceKind, EvidenceStrength } from "../domain/evidence";
import { searchBy } from "../lib/search";

export interface EvidenceFilters { kinds: EvidenceKind[]; strengths: EvidenceStrength[]; projectId?: string; }
export function filterEvidence(items: Evidence[], query: string, filters: EvidenceFilters): Evidence[] {
  const filtered = items.filter((item) => (!filters.projectId || item.projectId === filters.projectId) && (!filters.kinds.length || filters.kinds.includes(item.kind)) && (!filters.strengths.length || filters.strengths.includes(item.strength)));
  return searchBy(filtered, query, (item) => `${item.title} ${item.excerpt} ${item.source}`);
}
export function evidenceForProject(items: Evidence[], projectId: string): Evidence[] { return items.filter((item) => item.projectId === projectId); }
