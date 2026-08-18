import { projects } from "../../data/projects";
import { evidence } from "../../data/evidence";
import { decisions } from "../../data/decisions";
import { risks } from "../../data/risks";
import { tasks } from "../../data/tasks";
import { evidenceForProject } from "../../selectors/evidence";
import { tasksForProject } from "../../selectors/tasks";
import { risksForProject } from "../../selectors/risks";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { EmptyState } from "../../components/EmptyState";
import { HealthIndicator } from "../../components/HealthIndicator";
import { Progress } from "../../components/Progress";
import { StatCard } from "../../components/StatCard";
import { EvidenceCard } from "../evidence/EvidenceCard";
import { TaskCard } from "../planning/TaskCard";
export function ProjectDetail({ id }: { id:string }) { const project=projects.find((item) => item.id===id); if(!project) return <EmptyState title="Project not found" description="This project may have been archived or the address is incorrect." />; const projectEvidence=evidenceForProject(evidence,id); const projectTasks=tasksForProject(tasks,id); const projectRisks=risksForProject(risks,id); const projectDecisions=decisions.filter((item) => item.projectId===id); return <><Breadcrumbs items={[{label:"Projects",href:"/projects"},{label:project.name}]} /><header className="project-detail-header"><div><p className="eyebrow">{project.stage}</p><h1>{project.name}</h1><p>{project.summary}</p></div><HealthIndicator health={project.health} /></header><Progress value={project.progress} label={`${project.name} progress`} /><div className="stat-grid project-stats"><StatCard label="Progress" value={`${project.progress}%`} /><StatCard label="Evidence" value={String(projectEvidence.length)} /><StatCard label="Decisions" value={String(projectDecisions.length)} /><StatCard label="Open risks" value={String(projectRisks.length)} /></div><section className="detail-section"><h2>Evidence</h2><div className="evidence-grid">{projectEvidence.map((item) => <EvidenceCard key={item.id} item={item} />)}</div></section><section className="detail-section"><h2>Work in progress</h2><div className="detail-task-grid">{projectTasks.filter((task) => task.status!=="done").map((task) => <TaskCard key={task.id} task={task} />)}</div></section></>; }
