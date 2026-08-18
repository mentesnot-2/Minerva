"use client";
import { Link, NavLink } from "react-router-dom";
import { primaryNavigation, secondaryNavigation, type NavigationItem } from "../navigation/routes";

function NavItem({ item }: { item: NavigationItem }) { return <NavLink end={item.href === "/"} className={({isActive}) => `nav-item${isActive ? " active" : ""}`} to={item.href}><span aria-hidden="true">{item.symbol}</span><span>{item.label}</span></NavLink>; }
export function SideNav() { return <aside className="sidebar"><Link className="brand" to="/" aria-label="Minerva home"><span className="brand-mark">M</span><span>Minerva</span></Link><nav className="nav-list" aria-label="Primary navigation">{primaryNavigation.map((item) => <NavItem key={item.href} item={item} />)}</nav><nav className="nav-list nav-secondary" aria-label="Workspace navigation">{secondaryNavigation.map((item) => <NavItem key={item.href} item={item} />)}</nav><div className="sidebar-footer"><span className="avatar">AK</span><span><strong>Amara Kebede</strong><small>Research lead</small></span></div></aside>; }
