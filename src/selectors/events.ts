import type { CalendarEvent } from "../domain/event";
import { groupBy } from "../lib/group";
import { startOfDay } from "../lib/date";

export function eventsByDay(items: CalendarEvent[]): Map<string, CalendarEvent[]> { return groupBy(items, (event) => startOfDay(event.startsAt).toISOString()); }
export function upcomingEvents(items: CalendarEvent[], from = new Date()): CalendarEvent[] { return items.filter((event) => new Date(event.endsAt) >= from).sort((a, b) => a.startsAt.localeCompare(b.startsAt)); }
