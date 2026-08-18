import type { Metadata } from "next";
import { InboxView } from "../../src/features/inbox/InboxView";
export const metadata:Metadata={title:"Inbox · Minerva",description:"Workspace notifications and updates."};
export default function InboxPage(){return <InboxView />;}
