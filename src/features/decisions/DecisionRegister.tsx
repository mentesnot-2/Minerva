"use client";
import { useMemo, useState } from "react";
import { decisions } from "../../data/decisions";
import type { DecisionStatus } from "../../domain/decision";
import { filterDecisions } from "../../selectors/decisions";
import { Button } from "../../components/Button";
import { FilterChip } from "../../components/FilterChip";
import { PageHeader } from "../../components/PageHeader";
import { SearchField } from "../../components/SearchField";
import { DecisionCard } from "./DecisionCard";
const statuses:DecisionStatus[]=["draft","review","approved","revisited"];
export function DecisionRegister() { const [query,setQuery]=useState(""); const [status,setStatus]=useState<DecisionStatus|undefined>(); const visible=useMemo(() => filterDecisions(decisions,query,status?[status]:[]),[query,status]); return <><PageHeader eyebrow="Accountability" title="Decision register" description="Keep the rationale, evidence, owners, and review dates behind every important choice." actions={<Button>Record decision</Button>} /><div className="filter-bar"><SearchField value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search decisions…" /><div>{statuses.map((value) => <FilterChip key={value} selected={status===value} onClick={() => setStatus(status===value?undefined:value)}>{value}</FilterChip>)}</div></div><div className="decision-list">{visible.map((decision) => <DecisionCard key={decision.id} decision={decision} />)}</div></>; }
