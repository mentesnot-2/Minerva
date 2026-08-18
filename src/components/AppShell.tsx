import type { ReactNode } from "react";
import { SkipLink } from "./SkipLink";
import { SideNav } from "./SideNav";
import { TopBar } from "./TopBar";
export function AppShell({ children }: { children: ReactNode }) { return <><SkipLink /><div className="app-shell"><SideNav /><section className="workspace"><TopBar /><main id="main-content" className="content" tabIndex={-1}>{children}</main></section></div></>; }
