export interface NavigationItem { href: string; label: string; symbol: string; description: string; }
export const primaryNavigation: NavigationItem[] = [
  { href:"/", label:"Overview", symbol:"⌂", description:"Workspace overview" },
  { href:"/projects", label:"Projects", symbol:"▦", description:"Research projects" },
  { href:"/evidence", label:"Evidence", symbol:"◈", description:"Evidence library" },
  { href:"/decisions", label:"Decisions", symbol:"◆", description:"Decision records" },
  { href:"/planning", label:"Planning", symbol:"□", description:"Tasks and calendar" },
  { href:"/analytics", label:"Analytics", symbol:"⌁", description:"Operational analytics" },
];
export const secondaryNavigation: NavigationItem[] = [
  { href:"/team", label:"Team", symbol:"◎", description:"Members and workload" },
  { href:"/inbox", label:"Inbox", symbol:"◇", description:"Notifications" },
  { href:"/settings", label:"Settings", symbol:"⚙", description:"Workspace settings" },
  { href:"/help", label:"Help", symbol:"?", description:"Guides and shortcuts" },
];
