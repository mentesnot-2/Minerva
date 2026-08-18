import type { Metadata } from "next";
import { SettingsForm } from "../../src/features/settings/SettingsForm";
export const metadata:Metadata={title:"Settings · Minerva",description:"Workspace and notification preferences."};
export default function SettingsPage(){return <SettingsForm />;}
