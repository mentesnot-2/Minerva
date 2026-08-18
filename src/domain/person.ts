import type { AuditedEntity } from "./shared";

export type Role = "admin" | "research-lead" | "researcher" | "analyst" | "stakeholder";

export interface Person extends AuditedEntity {
  name: string;
  initials: string;
  email: string;
  role: Role;
  title: string;
  color: string;
  timezone: string;
  active: boolean;
}
