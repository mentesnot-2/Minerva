import { decisions } from "../../data/decisions";
import { evidence } from "../../data/evidence";
import { projects } from "../../data/projects";
import { tasks } from "../../data/tasks";
import { dashboardSummary } from "../../selectors/dashboard";
import { StatCard } from "../../components/StatCard";
export function DashboardSignals() { const summary=dashboardSummary(projects,tasks,evidence,decisions); return <section className="stat-grid" aria-label="Workspace summary"><StatCard label="Active projects" value={String(summary.activeProjects)} detail="Across four research streams" tone="coral" /><StatCard label="Open tasks" value={String(summary.openTasks)} detail="Two due this week" tone="blue" /><StatCard label="Evidence items" value={String(summary.evidenceCount)} detail="38 reviewed this month" tone="violet" /><StatCard label="Pending decisions" value={String(summary.pendingDecisions)} detail="One awaiting review" /></section>; }
