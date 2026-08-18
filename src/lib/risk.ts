import type { Risk } from "../domain/risk";

export function riskScore(risk: Pick<Risk, "likelihood" | "impact">): number { return risk.likelihood * risk.impact; }
export function riskBand(score: number): "low" | "medium" | "high" | "critical" {
  if (score >= 20) return "critical";
  if (score >= 12) return "high";
  if (score >= 6) return "medium";
  return "low";
}
