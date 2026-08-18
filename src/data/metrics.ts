import type { Metric } from "../domain/metric";

export const metrics: Metric[] = [
  { id:"metric-cycle", label:"Decision cycle", unit:"days", trend:"down", change:-12, values:[{date:"2026-03-01",value:24},{date:"2026-04-01",value:22},{date:"2026-05-01",value:21},{date:"2026-06-01",value:19},{date:"2026-07-01",value:18},{date:"2026-08-01",value:17}] },
  { id:"metric-evidence", label:"Evidence coverage", unit:"percent", trend:"up", change:8, values:[{date:"2026-03-01",value:58},{date:"2026-04-01",value:61},{date:"2026-05-01",value:64},{date:"2026-06-01",value:68},{date:"2026-07-01",value:72},{date:"2026-08-01",value:76}] },
  { id:"metric-throughput", label:"Research throughput", unit:"count", trend:"up", change:14, values:[{date:"2026-03-01",value:26},{date:"2026-04-01",value:29},{date:"2026-05-01",value:31},{date:"2026-06-01",value:33},{date:"2026-07-01",value:35},{date:"2026-08-01",value:38}] },
  { id:"metric-confidence", label:"Decision confidence", unit:"score", trend:"flat", change:1, values:[{date:"2026-03-01",value:7.1},{date:"2026-04-01",value:7.3},{date:"2026-05-01",value:7.2},{date:"2026-06-01",value:7.4},{date:"2026-07-01",value:7.4},{date:"2026-08-01",value:7.5}] },
];
