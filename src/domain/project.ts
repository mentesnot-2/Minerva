import type { AuditedEntity, EntityId, Health, ISODate } from "./shared";

export type ProjectStage = "discovery" | "fieldwork" | "synthesis" | "decision" | "complete";

export interface Project extends AuditedEntity {
  name: string;
  summary: string;
  stage: ProjectStage;
  health: Health;
  progress: number;
  ownerId: EntityId;
  memberIds: EntityId[];
  tagIds: EntityId[];
  startDate: ISODate;
  dueDate: ISODate;
}
