import type { EntityId, ISODate } from "./shared";

export interface MetricPoint { date: ISODate; value: number; }

export interface Metric {
  id: EntityId;
  label: string;
  unit: "count" | "percent" | "days" | "score";
  trend: "up" | "down" | "flat";
  change: number;
  values: MetricPoint[];
}
