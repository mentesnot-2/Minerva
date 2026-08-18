import type { AuditedEntity, EntityId, ISODate } from "./shared";

export type EvidenceKind = "interview" | "survey" | "analytics" | "document" | "observation";
export type EvidenceStrength = "weak" | "moderate" | "strong";

export interface Evidence extends AuditedEntity {
  title: string;
  excerpt: string;
  kind: EvidenceKind;
  strength: EvidenceStrength;
  projectId: EntityId;
  authorId: EntityId;
  tagIds: EntityId[];
  capturedAt: ISODate;
  source: string;
}
