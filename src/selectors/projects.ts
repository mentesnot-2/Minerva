import type { Project, ProjectStage } from "../domain/project";
import { searchBy } from "../lib/search";

export function filterProjects(items: Project[], query: string, stages: ProjectStage[] = []): Project[] {
  const scoped = stages.length ? items.filter((project) => stages.includes(project.stage)) : items;
  return searchBy(scoped, query, (project) => `${project.name} ${project.summary} ${project.stage}`);
}
export function activeProjects(items: Project[]): Project[] { return items.filter((project) => project.stage !== "complete"); }
export function projectById(items: Project[], id: string): Project | undefined { return items.find((project) => project.id === id); }
