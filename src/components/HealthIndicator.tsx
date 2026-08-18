import type { Health } from "../domain/shared";

const labels: Record<Health,string> = { "on-track":"On track", "at-risk":"At risk", blocked:"Blocked" };
export function HealthIndicator({ health }: { health: Health }) { return <span className={`health health-${health}`}><span aria-hidden="true" />{labels[health]}</span>; }
