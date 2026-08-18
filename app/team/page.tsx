import type { Metadata } from "next";
import { TeamDirectory } from "../../src/features/team/TeamDirectory";
export const metadata:Metadata={title:"Team · Minerva",description:"Research team expertise and workload."};
export default function TeamPage(){return <TeamDirectory />;}
