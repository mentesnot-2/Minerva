import type { AuditedEntity, EntityId, ISODate } from "./shared";

export type EventKind = "interview" | "workshop" | "review" | "deadline" | "focus-time";

export interface CalendarEvent extends AuditedEntity {
  title: string;
  kind: EventKind;
  startsAt: ISODate;
  endsAt: ISODate;
  projectId?: EntityId;
  attendeeIds: EntityId[];
  location?: string;
}
