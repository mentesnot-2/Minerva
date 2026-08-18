import type { AuditedEntity, EntityId } from "./shared";

export interface Comment extends AuditedEntity {
  body: string;
  authorId: EntityId;
  entityId: EntityId;
  entityType: "project" | "evidence" | "decision" | "task";
  parentId?: EntityId;
  resolved: boolean;
  mentionIds: EntityId[];
}
