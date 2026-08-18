"use client";
import { useMemo, useState } from "react";
import { tasks } from "../../data/tasks";
import type { TaskStatus } from "../../domain/task";
import { tasksByStatus } from "../../selectors/tasks";
import { Button } from "../../components/Button";
import { PageHeader } from "../../components/PageHeader";
import { TaskCard } from "./TaskCard";
const columns:TaskStatus[]=["backlog","planned","in-progress","review","done"];
export function PlanningBoard() { const [hidden,setHidden]=useState<TaskStatus[]>([]); const grouped=useMemo(() => tasksByStatus(tasks),[]); return <><PageHeader eyebrow="Delivery" title="Planning" description="Balance research work, decision reviews, and team capacity in one view." actions={<Button>Add task</Button>} /><div className="board-controls"><span>Show columns:</span>{columns.map((column) => <label key={column}><input type="checkbox" checked={!hidden.includes(column)} onChange={() => setHidden((current) => current.includes(column) ? current.filter((item) => item!==column) : [...current,column])} /> {column}</label>)}</div><div className="task-board">{columns.filter((column) => !hidden.includes(column)).map((column) => <section key={column} className="task-column" aria-labelledby={`column-${column}`}><header><h2 id={`column-${column}`}>{column}</h2><span>{grouped.get(column)?.length ?? 0}</span></header>{grouped.get(column)?.map((task) => <TaskCard key={task.id} task={task} />)}</section>)}</div></>; }
