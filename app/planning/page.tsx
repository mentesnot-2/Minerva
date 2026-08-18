import type { Metadata } from "next";
import { PlanningBoard } from "../../src/features/planning/PlanningBoard";
export const metadata:Metadata={title:"Planning · Minerva",description:"Research planning, tasks, and team delivery."};
export default function PlanningPage(){return <PlanningBoard />;}
