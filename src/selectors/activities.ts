import type { Activity } from "../domain/activity";

export function recentActivities(items: Activity[], limit = 10): Activity[] { return [...items].sort((a, b) => b.occurredAt.localeCompare(a.occurredAt)).slice(0, limit); }
export function activitiesForObject(items: Activity[], objectId: string): Activity[] { return items.filter((item) => item.objectId === objectId); }
