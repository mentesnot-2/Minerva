import type { Risk } from "../domain/risk";

export const risks: Risk[] = [
  { id:"risk-01", title:"Enterprise sample overrepresents experienced admins", description:"Current participants may understate first-time setup confusion.", projectId:"project-atlas", ownerId:"person-lina", likelihood:3, impact:4, status:"at-risk", mitigation:"Recruit two first-time administrators before decision review.", reviewDate:"2026-08-21", createdAt:"2026-08-12", updatedAt:"2026-08-17" },
  { id:"risk-02", title:"Survey packaging differs from production", description:"Visual presentation could influence comprehension independently of naming.", projectId:"project-northstar", ownerId:"person-noah", likelihood:4, impact:3, status:"at-risk", mitigation:"Run a controlled comparison using production-equivalent cards.", reviewDate:"2026-08-24", createdAt:"2026-08-13", updatedAt:"2026-08-16" },
  { id:"risk-03", title:"Recruitment pipeline is stalled", description:"Low-collaboration teams are not responding to interview invitations.", projectId:"project-beacon", ownerId:"person-lina", likelihood:5, impact:4, status:"blocked", mitigation:"Partner with customer success for warm introductions.", reviewDate:"2026-08-20", createdAt:"2026-08-14", updatedAt:"2026-08-18" },
];
