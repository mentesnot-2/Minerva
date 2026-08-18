import type { AuditedEntity, EntityId, Health, ISODate } from "./shared";

export interface Risk extends AuditedEntity {
  title: string;
  description: string;
  projectId: EntityId;
  ownerId: EntityId;
  likelihood: 1 | 2 | 3 | 4 | 5;
  impact: 1 | 2 | 3 | 4 | 5;
  status: Health;
  mitigation: string;
  reviewDate: ISODate;
}
