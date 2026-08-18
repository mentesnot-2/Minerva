import type { ReactNode } from "react";
export function InlineNotice({ title, children, tone = "info" }: { title:string; children:ReactNode; tone?:"info"|"warning"|"danger" }) { return <aside className={`inline-notice notice-${tone}`}><strong>{title}</strong><div>{children}</div></aside>; }
