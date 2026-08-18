import type { Comment } from "../domain/comment";

export function commentsFor(items: Comment[], entityId: string): Comment[] { return items.filter((comment) => comment.entityId === entityId).sort((a, b) => a.createdAt.localeCompare(b.createdAt)); }
export function unresolvedComments(items: Comment[]): Comment[] { return items.filter((comment) => !comment.resolved); }
