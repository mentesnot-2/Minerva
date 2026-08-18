import { ActiveProjects } from "../src/features/dashboard/ActiveProjects";
import { ActivityFeed } from "../src/features/dashboard/ActivityFeed";
import { DashboardHero } from "../src/features/dashboard/DashboardHero";
import { DashboardSignals } from "../src/features/dashboard/DashboardSignals";

export default function Home() {
  return (
    <>
      <DashboardHero />
      <DashboardSignals />
      <div className="dashboard-grid">
        <ActiveProjects />
        <ActivityFeed />
      </div>
    </>
  );
}
