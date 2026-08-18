import { useParams } from "react-router-dom";
import { ProjectDetail } from "../features/projects/ProjectDetail";
export function ProjectPage(){const {id=""}=useParams();return <ProjectDetail id={id} />;}
