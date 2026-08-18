import { Card } from "./Card";
export function StatCard({ label, value, detail, tone = "default" }: { label: string; value: string; detail?: string; tone?: "default"|"coral"|"blue"|"violet" }) { return <Card className={`stat-card stat-${tone}`}><span>{label}</span><strong>{value}</strong>{detail && <small>{detail}</small>}</Card>; }
