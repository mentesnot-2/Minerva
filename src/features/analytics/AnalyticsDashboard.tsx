import { metrics } from "../../data/metrics";
import { risks } from "../../data/risks";
import { projects } from "../../data/projects";
import { rankedRisks } from "../../selectors/risks";
import { riskBand, riskScore } from "../../lib/risk";
import { Badge } from "../../components/Badge";
import { PageHeader } from "../../components/PageHeader";
import { MetricChart } from "./MetricChart";
export function AnalyticsDashboard() { return <><PageHeader eyebrow="Operations" title="Analytics" description="Measure research throughput, evidence quality, decision velocity, and delivery risk." /><div className="metric-grid">{metrics.map((metric) => <MetricChart key={metric.id} metric={metric} />)}</div><section className="risk-table"><h2>Portfolio risks</h2><div className="table-wrap"><table><thead><tr><th>Risk</th><th>Project</th><th>Score</th><th>Band</th><th>Mitigation</th></tr></thead><tbody>{rankedRisks(risks).map((risk) => { const score=riskScore(risk); return <tr key={risk.id}><th scope="row">{risk.title}</th><td>{projects.find((project) => project.id===risk.projectId)?.name}</td><td>{score}/25</td><td><Badge tone={score>=20?"danger":score>=12?"warning":"neutral"}>{riskBand(score)}</Badge></td><td>{risk.mitigation}</td></tr>; })}</tbody></table></div></section></>; }
