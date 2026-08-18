import type { Person } from "../domain/person";

export const people: Person[] = [
  { id:"person-amara", name:"Amara Kebede", initials:"AK", email:"amara@minerva.local", role:"research-lead", title:"Research lead", color:"#d7a8ff", timezone:"Africa/Addis_Ababa", active:true, createdAt:"2026-01-12", updatedAt:"2026-08-18" },
  { id:"person-lina", name:"Lina Moretti", initials:"LM", email:"lina@minerva.local", role:"researcher", title:"Senior researcher", color:"#ffb59f", timezone:"Europe/Rome", active:true, createdAt:"2026-01-14", updatedAt:"2026-08-16" },
  { id:"person-noah", name:"Noah Williams", initials:"NW", email:"noah@minerva.local", role:"analyst", title:"Product analyst", color:"#8cc7ff", timezone:"America/New_York", active:true, createdAt:"2026-02-03", updatedAt:"2026-08-15" },
  { id:"person-samir", name:"Samir Chen", initials:"SC", email:"samir@minerva.local", role:"researcher", title:"Service designer", color:"#95d4bc", timezone:"Asia/Singapore", active:true, createdAt:"2026-02-07", updatedAt:"2026-08-17" },
  { id:"person-maya", name:"Maya Okafor", initials:"MO", email:"maya@minerva.local", role:"stakeholder", title:"VP Product", color:"#f7cf74", timezone:"Africa/Lagos", active:true, createdAt:"2026-02-18", updatedAt:"2026-08-12" },
];
