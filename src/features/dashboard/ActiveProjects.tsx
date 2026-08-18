import { Link } from "react-router-dom";
import { projects } from "../../data/projects";
import { people } from "../../data/people";
import { activeProjects } from "../../selectors/projects";
import { peopleByIds } from "../../selectors/people";
import { AvatarStack } from "../../components/AvatarStack";
import { HealthIndicator } from "../../components/HealthIndicator";
import { Progress } from "../../components/Progress";
import { SectionHeader } from "../../components/SectionHeader";
export function ActiveProjects() { return <section className="section-block"><SectionHeader eyebrow="In motion" title="Active projects" action={<Link to="/projects">View all projects →</Link>} /><div className="project-list">{activeProjects(projects).slice(0,4).map((project,index) => <article className="project-row detailed" key={project.id}><span className="project-index">0{index+1}</span><div><div className="project-title"><Link to={`/projects/${project.id}`}><h3>{project.name}</h3></Link><HealthIndicator health={project.health} /></div><Progress value={project.progress} label={project.name} /></div><AvatarStack people={peopleByIds(people,project.memberIds)} /><strong className="progress-value">{project.progress}%</strong></article>)}</div></section>; }
