import { Link } from "react-router-dom";
import type { Project } from "../../domain/project";
import { people } from "../../data/people";
import { peopleByIds } from "../../selectors/people";
import { AvatarStack } from "../../components/AvatarStack";
import { Card } from "../../components/Card";
import { HealthIndicator } from "../../components/HealthIndicator";
import { Progress } from "../../components/Progress";
export function ProjectCard({ project }: { project:Project }) { return <Card className="project-card"><header><span className="stage-label">{project.stage}</span><HealthIndicator health={project.health} /></header><Link to={`/projects/${project.id}`}><h2>{project.name}</h2></Link><p>{project.summary}</p><Progress value={project.progress} label={`${project.name} progress`} /><footer><AvatarStack people={peopleByIds(people,project.memberIds)} /><strong>{project.progress}%</strong></footer></Card>; }
