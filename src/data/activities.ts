import type { Activity } from "../domain/activity";

export const activities: Activity[] = [
  { id:"activity-01", actorId:"person-lina", verb:"added evidence to", objectType:"project", objectId:"project-atlas", objectLabel:"Atlas evidence review", occurredAt:"2026-08-18T09:42:00+03:00" },
  { id:"activity-02", actorId:"person-noah", verb:"updated", objectType:"evidence", objectId:"evidence-02", objectLabel:"Package names fail comprehension test", occurredAt:"2026-08-18T09:06:00+03:00" },
  { id:"activity-03", actorId:"person-samir", verb:"resolved a comment on", objectType:"decision", objectId:"decision-03", objectLabel:"Create a shared discovery record", occurredAt:"2026-08-17T16:31:00+03:00" },
  { id:"activity-04", actorId:"person-maya", verb:"requested changes to", objectType:"decision", objectId:"decision-01", objectLabel:"Owner-led setup checklist", occurredAt:"2026-08-17T14:22:00+03:00" },
  { id:"activity-05", actorId:"person-amara", verb:"completed", objectType:"task", objectId:"task-06", objectLabel:"Archive prototype artifacts", occurredAt:"2026-08-17T11:18:00+03:00" },
];
