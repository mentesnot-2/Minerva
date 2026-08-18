import type { AuditedEntity, EntityId, ISODate } from "./shared";

export type DecisionStatus = "draft" | "review" | "approved" | "revisited";

export interface Decision extends AuditedEntity {
  title: string;
  context: string;
  outcome: string;
  status: DecisionStatus;
  projectId: EntityId;
  ownerId: EntityId;
  evidenceIds: EntityId[];
  reviewerIds: EntityId[];
  decidedAt?: ISODate;
  reviewDate: ISODate;
}
