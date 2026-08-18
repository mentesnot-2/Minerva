import type { EntityId } from "./shared";

export interface Tag {
  id: EntityId;
  name: string;
  color: string;
  category: "topic" | "method" | "audience" | "priority";
}
