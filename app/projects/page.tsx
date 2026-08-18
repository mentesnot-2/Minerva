import type { Metadata } from "next";
import { ProjectsExplorer } from "../../src/features/projects/ProjectsExplorer";
export const metadata:Metadata={title:"Projects · Minerva",description:"Research projects from framing through decision."};
export default function ProjectsPage(){return <ProjectsExplorer />;}
