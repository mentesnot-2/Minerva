import type { Task, TaskStatus } from "../domain/task";
import { isOverdue } from "../lib/date";
import { groupBy } from "../lib/group";

export function tasksByStatus(items: Task[]): Map<TaskStatus, Task[]> { return groupBy(items, (task) => task.status); }
export function tasksForProject(items: Task[], projectId: string): Task[] { return items.filter((task) => task.projectId === projectId); }
export function overdueTasks(items: Task[], now = new Date()): Task[] { return items.filter((task) => task.status !== "done" && isOverdue(task.dueDate, now)); }
export function workloadForPerson(items: Task[], personId: string): number { return items.filter((task) => task.assigneeId === personId && task.status !== "done").reduce((sum, task) => sum + task.estimate, 0); }
