import type { Decision } from "../domain/decision";
import type { Evidence } from "../domain/evidence";
import type { Project } from "../domain/project";
import type { Task } from "../domain/task";

export interface DashboardSummary { activeProjects: number; openTasks: number; evidenceCount: number; pendingDecisions: number; }
export function dashboardSummary(projects: Project[], tasks: Task[], evidence: Evidence[], decisions: Decision[]): DashboardSummary {
  return { activeProjects:projects.filter((item) => item.stage !== "complete").length, openTasks:tasks.filter((item) => item.status !== "done").length, evidenceCount:evidence.length, pendingDecisions:decisions.filter((item) => item.status === "draft" || item.status === "review").length };
}
