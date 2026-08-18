import type { Metadata } from "next";
import { projects } from "../../../src/data/projects";
import { ProjectDetail } from "../../../src/features/projects/ProjectDetail";
export function generateStaticParams(){return projects.map((project)=>({id:project.id}));}
export async function generateMetadata({params}:{params:Promise<{id:string}>}):Promise<Metadata>{const {id}=await params;const project=projects.find((item)=>item.id===id);return {title:project?`${project.name} · Minerva`:"Project · Minerva",description:project?.summary};}
export default async function ProjectPage({params}:{params:Promise<{id:string}>}){const {id}=await params;return <ProjectDetail id={id} />;}
