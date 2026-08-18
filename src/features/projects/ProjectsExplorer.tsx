"use client";
import { useMemo, useState } from "react";
import { projects } from "../../data/projects";
import type { ProjectStage } from "../../domain/project";
import { filterProjects } from "../../selectors/projects";
import { Button } from "../../components/Button";
import { EmptyState } from "../../components/EmptyState";
import { FilterChip } from "../../components/FilterChip";
import { LiveRegion } from "../../components/LiveRegion";
import { PageHeader } from "../../components/PageHeader";
import { SearchField } from "../../components/SearchField";
import { ProjectCard } from "./ProjectCard";
const stages: ProjectStage[]=["discovery","fieldwork","synthesis","decision","complete"];
export function ProjectsExplorer() { const [query,setQuery]=useState(""); const [selected,setSelected]=useState<ProjectStage[]>([]); const visible=useMemo(() => filterProjects(projects,query,selected),[query,selected]); const toggle=(stage:ProjectStage) => setSelected((current) => current.includes(stage) ? current.filter((item) => item !== stage) : [...current,stage]); return <><PageHeader eyebrow="Portfolio" title="Projects" description="Follow research from the first question to an accountable decision." actions={<Button>New project</Button>} /><div className="filter-bar"><SearchField value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects…" /><div>{stages.map((stage) => <FilterChip key={stage} selected={selected.includes(stage)} onClick={() => toggle(stage)}>{stage}</FilterChip>)}</div></div><LiveRegion message={`${visible.length} projects shown`} />{visible.length ? <div className="card-grid">{visible.map((project) => <ProjectCard key={project.id} project={project} />)}</div> : <EmptyState title="No projects match" description="Try a broader search or remove a stage filter." />}</>; }
