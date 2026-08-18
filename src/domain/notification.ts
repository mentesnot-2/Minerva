import type { AuditedEntity, EntityId } from "./shared";

export type NotificationKind = "mention" | "assignment" | "decision" | "deadline" | "system";

export interface Notification extends AuditedEntity {
  kind: NotificationKind;
  title: string;
  message: string;
  recipientId: EntityId;
  actorId?: EntityId;
  targetId?: EntityId;
  read: boolean;
}
