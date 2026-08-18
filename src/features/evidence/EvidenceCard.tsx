import type { Evidence } from "../../domain/evidence";
import { projects } from "../../data/projects";
import { Badge } from "../../components/Badge";
import { Card } from "../../components/Card";
import { formatDate } from "../../lib/format";
export function EvidenceCard({ item }: { item:Evidence }) { const project=projects.find((candidate) => candidate.id === item.projectId); const tone=item.strength === "strong" ? "positive" : item.strength === "moderate" ? "warning" : "neutral"; return <Card className="evidence-card"><header><Badge tone="info">{item.kind}</Badge><Badge tone={tone}>{item.strength}</Badge></header><h2>{item.title}</h2><blockquote>{item.excerpt}</blockquote><footer><span>{project?.name}</span><time dateTime={item.capturedAt}>{formatDate(item.capturedAt)}</time></footer></Card>; }
