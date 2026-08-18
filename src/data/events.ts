import type { CalendarEvent } from "../domain/event";

export const events: CalendarEvent[] = [
  { id:"event-01", title:"Atlas synthesis workshop", kind:"workshop", startsAt:"2026-08-18T10:00:00+03:00", endsAt:"2026-08-18T11:30:00+03:00", projectId:"project-atlas", attendeeIds:["person-amara","person-lina","person-noah"], location:"Studio A", createdAt:"2026-08-10", updatedAt:"2026-08-17" },
  { id:"event-02", title:"Pricing research review", kind:"review", startsAt:"2026-08-18T15:00:00+03:00", endsAt:"2026-08-18T15:45:00+03:00", projectId:"project-northstar", attendeeIds:["person-noah","person-maya"], location:"Video call", createdAt:"2026-08-12", updatedAt:"2026-08-16" },
  { id:"event-03", title:"Enterprise admin interview", kind:"interview", startsAt:"2026-08-19T09:30:00+03:00", endsAt:"2026-08-19T10:30:00+03:00", projectId:"project-atlas", attendeeIds:["person-lina"], location:"Video call", createdAt:"2026-08-15", updatedAt:"2026-08-15" },
  { id:"event-04", title:"Orchid decision checkpoint", kind:"deadline", startsAt:"2026-08-21T17:00:00+03:00", endsAt:"2026-08-21T17:30:00+03:00", projectId:"project-orchid", attendeeIds:["person-samir","person-amara","person-maya"], createdAt:"2026-08-01", updatedAt:"2026-08-14" },
];
