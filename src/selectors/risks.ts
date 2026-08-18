import type { Risk } from "../domain/risk";
import { riskScore } from "../lib/risk";

export function rankedRisks(items: Risk[]): Risk[] { return [...items].sort((a, b) => riskScore(b) - riskScore(a)); }
export function risksForProject(items: Risk[], projectId: string): Risk[] { return rankedRisks(items.filter((risk) => risk.projectId === projectId)); }
export function criticalRisks(items: Risk[]): Risk[] { return rankedRisks(items).filter((risk) => riskScore(risk) >= 20); }
