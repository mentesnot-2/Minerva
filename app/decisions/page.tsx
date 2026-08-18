import type { Metadata } from "next";
import { DecisionRegister } from "../../src/features/decisions/DecisionRegister";
export const metadata:Metadata={title:"Decisions · Minerva",description:"Accountable decision records connected to evidence."};
export default function DecisionsPage(){return <DecisionRegister />;}
