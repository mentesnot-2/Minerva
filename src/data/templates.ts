import type { ProjectTemplate } from "../domain/template";

export const templates: ProjectTemplate[] = [
  { id:"template-discovery", name:"Product discovery", description:"Frame an opportunity, gather evidence, and converge on a decision.", stageNames:["Frame","Explore","Synthesize","Decide"], defaultTaskTitles:["Draft research brief","Recruit participants","Run fieldwork","Synthesize evidence","Review decision"], ownerId:"person-amara", shared:true, createdAt:"2026-02-12", updatedAt:"2026-07-02" },
  { id:"template-concept", name:"Concept validation", description:"Test a product concept across desirability, usability, and comprehension.", stageNames:["Plan","Prototype","Test","Recommend"], defaultTaskTitles:["Define assumptions","Build prototype","Run sessions","Score evidence","Write recommendation"], ownerId:"person-samir", shared:true, createdAt:"2026-03-04", updatedAt:"2026-06-18" },
  { id:"template-continuous", name:"Continuous research", description:"Maintain a recurring cadence of interviews and insight sharing.", stageNames:["Recruit","Interview","Code","Share"], defaultTaskTitles:["Refresh recruitment pool","Schedule interviews","Code new notes","Publish weekly digest"], ownerId:"person-lina", shared:false, createdAt:"2026-04-15", updatedAt:"2026-08-01" },
];
