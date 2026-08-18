"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { primaryNavigation, secondaryNavigation, type NavigationItem } from "../navigation/routes";

function NavItem({ item }: { item: NavigationItem }) { const pathname=usePathname(); const active=item.href === "/" ? pathname === "/" : pathname.startsWith(item.href); return <Link className={`nav-item${active ? " active" : ""}`} href={item.href} aria-current={active ? "page" : undefined}><span aria-hidden="true">{item.symbol}</span><span>{item.label}</span></Link>; }
export function SideNav() { return <aside className="sidebar"><Link className="brand" href="/" aria-label="Minerva home"><span className="brand-mark">M</span><span>Minerva</span></Link><nav className="nav-list" aria-label="Primary navigation">{primaryNavigation.map((item) => <NavItem key={item.href} item={item} />)}</nav><nav className="nav-list nav-secondary" aria-label="Workspace navigation">{secondaryNavigation.map((item) => <NavItem key={item.href} item={item} />)}</nav><div className="sidebar-footer"><span className="avatar">AK</span><span><strong>Amara Kebede</strong><small>Research lead</small></span></div></aside>; }
