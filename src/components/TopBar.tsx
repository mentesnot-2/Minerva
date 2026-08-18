"use client";
import { useCallback } from "react";
import { useLocation } from "react-router-dom";
import { breadcrumbFor } from "../navigation/breadcrumbs";
import { useDisclosure } from "../hooks/useDisclosure";
import { useKeyboardShortcut } from "../hooks/useKeyboardShortcut";
import { CommandPalette } from "./CommandPalette";
import { NotificationPanel } from "./NotificationPanel";

export function TopBar() { const {pathname}=useLocation(); const command=useDisclosure(); const notices=useDisclosure(); const openCommand=useCallback(() => command.show(),[command]); useKeyboardShortcut("k",openCommand); return <><header className="topbar"><div><span className="topbar-context">Workspace</span><strong>{breadcrumbFor(pathname)}</strong></div><div className="topbar-actions"><button className="search-button" type="button" onClick={command.show}>Search workspace <kbd>⌘ K</kbd></button><button className="icon-button notice-button" type="button" aria-label="View 3 unread notifications" onClick={notices.toggle}>3</button></div></header><CommandPalette open={command.open} onClose={command.hide} /><NotificationPanel open={notices.open} onClose={notices.hide} /></>; }
