import type { Role } from "../domain/person";

const capabilities = {
  admin: ["read","write","delete","manage"],
  "research-lead": ["read","write","delete"],
  researcher: ["read","write"],
  analyst: ["read","write"],
  stakeholder: ["read"],
} as const satisfies Record<Role, readonly string[]>;

export type Capability = "read" | "write" | "delete" | "manage";
export function can(role: Role, capability: Capability): boolean { return capabilities[role].includes(capability as never); }
