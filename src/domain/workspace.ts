import type { EntityId, ISODate } from "./shared";

export interface WorkspacePreferences {
  theme: "light" | "dark" | "system";
  density: "comfortable" | "compact";
  weekStartsOn: 0 | 1 | 6;
  reducedMotion: boolean;
  emailDigest: "never" | "daily" | "weekly";
}

export interface Workspace {
  id: EntityId;
  name: string;
  plan: "starter" | "team" | "organization";
  createdAt: ISODate;
  memberIds: EntityId[];
  preferences: WorkspacePreferences;
}
