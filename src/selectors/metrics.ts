import type { Metric } from "../domain/metric";

export function latestMetricValue(metric: Metric): number { return metric.values.at(-1)?.value ?? 0; }
export function previousMetricValue(metric: Metric): number { return metric.values.at(-2)?.value ?? latestMetricValue(metric); }
export function metricDelta(metric: Metric): number { return latestMetricValue(metric) - previousMetricValue(metric); }
