import type { Metadata } from "next";
import { AnalyticsDashboard } from "../../src/features/analytics/AnalyticsDashboard";
export const metadata:Metadata={title:"Analytics · Minerva",description:"Research operations analytics and portfolio risk."};
export default function AnalyticsPage(){return <AnalyticsDashboard />;}
