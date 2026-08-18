import type { Comment } from "../domain/comment";

export const comments: Comment[] = [
  { id:"comment-01", body:"Can we separate unclear ownership from lack of permissions in this theme?", authorId:"person-noah", entityId:"evidence-01", entityType:"evidence", resolved:false, mentionIds:["person-lina"], createdAt:"2026-08-16T09:10:00+03:00", updatedAt:"2026-08-16T09:10:00+03:00" },
  { id:"comment-02", body:"The counter-evidence section should include the two experienced admin interviews.", authorId:"person-maya", entityId:"decision-01", entityType:"decision", resolved:false, mentionIds:["person-amara"], createdAt:"2026-08-17T14:22:00+03:00", updatedAt:"2026-08-17T14:22:00+03:00" },
  { id:"comment-03", body:"Added the warehouse query and cohort definition to the source note.", authorId:"person-noah", entityId:"evidence-04", entityType:"evidence", resolved:true, mentionIds:["person-lina"], createdAt:"2026-08-15T11:08:00+03:00", updatedAt:"2026-08-16T08:35:00+03:00" },
];
