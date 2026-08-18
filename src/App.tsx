import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import { RouteMetadata } from "./components/RouteMetadata";
import { AnalyticsDashboard } from "./features/analytics/AnalyticsDashboard";
import { DecisionRegister } from "./features/decisions/DecisionRegister";
import { EvidenceLibrary } from "./features/evidence/EvidenceLibrary";
import { HelpCenter } from "./features/help/HelpCenter";
import { InboxView } from "./features/inbox/InboxView";
import { PlanningBoard } from "./features/planning/PlanningBoard";
import { ProjectsExplorer } from "./features/projects/ProjectsExplorer";
import { SettingsForm } from "./features/settings/SettingsForm";
import { TeamDirectory } from "./features/team/TeamDirectory";
import { DashboardPage } from "./pages/DashboardPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProjectPage } from "./pages/ProjectPage";

export default function App(){return <BrowserRouter><RouteMetadata /><AppShell><Routes><Route path="/" element={<DashboardPage />} /><Route path="/projects" element={<ProjectsExplorer />} /><Route path="/projects/:id" element={<ProjectPage />} /><Route path="/evidence" element={<EvidenceLibrary />} /><Route path="/decisions" element={<DecisionRegister />} /><Route path="/planning" element={<PlanningBoard />} /><Route path="/analytics" element={<AnalyticsDashboard />} /><Route path="/team" element={<TeamDirectory />} /><Route path="/inbox" element={<InboxView />} /><Route path="/settings" element={<SettingsForm />} /><Route path="/help" element={<HelpCenter />} /><Route path="*" element={<NotFoundPage />} /></Routes></AppShell></BrowserRouter>;}
