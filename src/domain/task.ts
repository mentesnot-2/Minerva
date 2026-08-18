import type { AuditedEntity, EntityId, ISODate, Priority } from "./shared";

export type TaskStatus = "backlog" | "planned" | "in-progress" | "review" | "done";

export interface Task extends AuditedEntity {
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  projectId: EntityId;
  assigneeId?: EntityId;
  dueDate?: ISODate;
  estimate: number;
  tagIds: EntityId[];
}
