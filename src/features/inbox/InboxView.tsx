"use client";
import { useMemo, useState } from "react";
import { notifications as seed } from "../../data/notifications";
import { Badge } from "../../components/Badge";
import { Button } from "../../components/Button";
import { PageHeader } from "../../components/PageHeader";
export function InboxView() { const [read,setRead]=useState(() => new Set(seed.filter((item) => item.read).map((item) => item.id))); const unread=useMemo(() => seed.filter((item) => !read.has(item.id)).length,[read]); const markAll=() => setRead(new Set(seed.map((item) => item.id))); return <><PageHeader eyebrow="Updates" title="Inbox" description={`${unread} unread notifications across your research workspace.`} actions={<Button variant="secondary" onClick={markAll} disabled={!unread}>Mark all read</Button>} /><div className="inbox-list">{seed.map((item) => <article key={item.id} className={read.has(item.id)?"read":""}><button type="button" className="notice-toggle" aria-label={`Mark ${item.title} as ${read.has(item.id)?"unread":"read"}`} onClick={() => setRead((current) => { const next=new Set(current); if(next.has(item.id)) next.delete(item.id); else next.add(item.id); return next; })}><span /></button><div><Badge>{item.kind}</Badge><h2>{item.title}</h2><p>{item.message}</p></div></article>)}</div></>; }
