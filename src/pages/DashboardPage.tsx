import { ActiveProjects } from "../features/dashboard/ActiveProjects";
import { ActivityFeed } from "../features/dashboard/ActivityFeed";
import { DashboardHero } from "../features/dashboard/DashboardHero";
import { DashboardSignals } from "../features/dashboard/DashboardSignals";
export function DashboardPage(){return <><DashboardHero /><DashboardSignals /><div className="dashboard-grid"><ActiveProjects /><ActivityFeed /></div></>;}
