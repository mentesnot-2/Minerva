import type { Metadata } from "next";
import { EvidenceLibrary } from "../../src/features/evidence/EvidenceLibrary";
export const metadata:Metadata={title:"Evidence · Minerva",description:"Searchable research evidence with source context."};
export default function EvidencePage(){return <EvidenceLibrary />;}
