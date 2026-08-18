import type { EntityId, ISODate } from "./shared";

export interface Activity {
  id: EntityId;
  actorId: EntityId;
  verb: string;
  objectType: "project" | "evidence" | "decision" | "task" | "comment";
  objectId: EntityId;
  objectLabel: string;
  occurredAt: ISODate;
}
