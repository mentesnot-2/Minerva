import type { Notification } from "../domain/notification";

export function notificationsFor(items: Notification[], personId: string): Notification[] { return items.filter((item) => item.recipientId === personId).sort((a, b) => b.createdAt.localeCompare(a.createdAt)); }
export function unreadCount(items: Notification[], personId: string): number { return items.filter((item) => item.recipientId === personId && !item.read).length; }
