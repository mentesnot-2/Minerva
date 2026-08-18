export type EntityId = string;
export type ISODate = string;
export type Priority = "low" | "medium" | "high" | "critical";
export type Health = "on-track" | "at-risk" | "blocked";

export interface AuditedEntity {
  id: EntityId;
  createdAt: ISODate;
  updatedAt: ISODate;
}
