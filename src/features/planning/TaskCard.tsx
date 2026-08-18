import type { Task } from "../../domain/task";
import { people } from "../../data/people";
import { personById } from "../../selectors/people";
import { Avatar } from "../../components/Avatar";
import { Badge } from "../../components/Badge";
import { formatDate } from "../../lib/format";
export function TaskCard({ task }: { task:Task }) { const assignee=personById(people,task.assigneeId); return <article className="task-card"><Badge tone={task.priority === "critical" ? "danger" : task.priority === "high" ? "warning" : "neutral"}>{task.priority}</Badge><h3>{task.title}</h3><p>{task.description}</p><footer>{assignee ? <Avatar person={assignee} size="small" /> : <span>Unassigned</span>}<span>{task.dueDate ? formatDate(task.dueDate) : "No due date"}</span></footer></article>; }
