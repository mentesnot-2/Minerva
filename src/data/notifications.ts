import type { Notification } from "../domain/notification";

export const notifications: Notification[] = [
  { id:"notification-01", kind:"mention", title:"Noah mentioned you", message:"Can we separate unclear ownership from lack of permissions?", recipientId:"person-amara", actorId:"person-noah", targetId:"evidence-01", read:false, createdAt:"2026-08-18T09:20:00+03:00", updatedAt:"2026-08-18T09:20:00+03:00" },
  { id:"notification-02", kind:"decision", title:"Decision ready for review", message:"Replace role-neutral setup with an owner-led checklist", recipientId:"person-amara", actorId:"person-lina", targetId:"decision-01", read:false, createdAt:"2026-08-18T08:40:00+03:00", updatedAt:"2026-08-18T08:40:00+03:00" },
  { id:"notification-03", kind:"deadline", title:"Task due tomorrow", message:"Draft shared discovery schema", recipientId:"person-amara", actorId:"person-samir", targetId:"task-04", read:false, createdAt:"2026-08-18T08:00:00+03:00", updatedAt:"2026-08-18T08:00:00+03:00" },
  { id:"notification-04", kind:"assignment", title:"You were added to Atlas", message:"Lina added you as a reviewer on the synthesis brief.", recipientId:"person-amara", actorId:"person-lina", targetId:"project-atlas", read:true, createdAt:"2026-08-17T15:10:00+03:00", updatedAt:"2026-08-17T16:00:00+03:00" },
];
