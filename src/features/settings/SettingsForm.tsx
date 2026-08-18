"use client";
import { useState } from "react";
import { workspace } from "../../data/workspace";
import { Button } from "../../components/Button";
import { Field } from "../../components/Field";
import { PageHeader } from "../../components/PageHeader";
import { SelectField } from "../../components/SelectField";
import { LiveRegion } from "../../components/LiveRegion";
export function SettingsForm() { const [name,setName]=useState(workspace.name); const [digest,setDigest]=useState(workspace.preferences.emailDigest); const [saved,setSaved]=useState(""); const submit=(event:React.FormEvent) => { event.preventDefault(); setSaved("Workspace settings saved"); }; return <><PageHeader eyebrow="Workspace" title="Settings" description="Control workspace identity, display preferences, and notification cadence." /><form className="settings-form" onSubmit={submit}><section><h2>Workspace profile</h2><Field label="Workspace name" value={name} onChange={(event) => setName(event.target.value)} required /><Field label="Workspace ID" value={workspace.id} readOnly hint="This identifier cannot be changed." /></section><section><h2>Notifications</h2><SelectField label="Email digest" value={digest} onChange={(event) => setDigest(event.target.value as typeof digest)} options={[{value:"never",label:"Never"},{value:"daily",label:"Daily"},{value:"weekly",label:"Weekly"}]} /><label className="checkbox"><input type="checkbox" defaultChecked /><span aria-hidden="true" /><span>Notify me when a decision needs review</span></label></section><Button type="submit">Save changes</Button><LiveRegion message={saved} /></form></>; }
