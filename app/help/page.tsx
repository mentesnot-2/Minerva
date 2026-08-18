import type { Metadata } from "next";
import { HelpCenter } from "../../src/features/help/HelpCenter";
export const metadata:Metadata={title:"Help · Minerva",description:"Guidance and shortcuts for Minerva."};
export default function HelpPage(){return <HelpCenter />;}
