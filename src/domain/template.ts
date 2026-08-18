import type { AuditedEntity, EntityId } from "./shared";

export interface ProjectTemplate extends AuditedEntity {
  name: string;
  description: string;
  stageNames: string[];
  defaultTaskTitles: string[];
  ownerId: EntityId;
  shared: boolean;
}
