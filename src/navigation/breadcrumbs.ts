import { primaryNavigation, secondaryNavigation } from "./routes";
export function breadcrumbFor(pathname: string): string { return [...primaryNavigation,...secondaryNavigation].find((item) => item.href === pathname)?.label ?? "Minerva"; }
