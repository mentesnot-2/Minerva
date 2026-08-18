import type { Decision } from "../../domain/decision";
import { people } from "../../data/people";
import { projects } from "../../data/projects";
import { personById } from "../../selectors/people";
import { Badge } from "../../components/Badge";
import { Card } from "../../components/Card";
import { formatDate } from "../../lib/format";
export function DecisionCard({ decision }: { decision:Decision }) { const owner=personById(people,decision.ownerId); const project=projects.find((item) => item.id === decision.projectId); return <Card className="decision-card"><header><Badge tone={decision.status === "approved" ? "positive" : decision.status === "review" ? "warning" : "neutral"}>{decision.status}</Badge><span>{decision.evidenceIds.length} linked sources</span></header><h2>{decision.title}</h2><p>{decision.outcome}</p><dl><div><dt>Project</dt><dd>{project?.name}</dd></div><div><dt>Owner</dt><dd>{owner?.name}</dd></div><div><dt>Review</dt><dd>{formatDate(decision.reviewDate)}</dd></div></dl></Card>; }
