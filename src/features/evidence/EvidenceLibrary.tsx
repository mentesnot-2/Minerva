"use client";
import { useMemo, useState } from "react";
import { evidence } from "../../data/evidence";
import type { EvidenceKind, EvidenceStrength } from "../../domain/evidence";
import { filterEvidence } from "../../selectors/evidence";
import { Button } from "../../components/Button";
import { EmptyState } from "../../components/EmptyState";
import { FilterChip } from "../../components/FilterChip";
import { PageHeader } from "../../components/PageHeader";
import { SearchField } from "../../components/SearchField";
import { EvidenceCard } from "./EvidenceCard";
const kinds:EvidenceKind[]=["interview","survey","analytics","document","observation"];
export function EvidenceLibrary() { const [query,setQuery]=useState(""); const [kind,setKind]=useState<EvidenceKind|undefined>(); const [strength,setStrength]=useState<EvidenceStrength|undefined>(); const visible=useMemo(() => filterEvidence(evidence,query,{kinds:kind?[kind]:[],strengths:strength?[strength]:[]}),[query,kind,strength]); return <><PageHeader eyebrow="Repository" title="Evidence library" description="Trace every conclusion back to a source, method, and research context." actions={<Button>Add evidence</Button>} /><div className="filter-bar stacked"><SearchField value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search evidence and sources…" /><div>{kinds.map((value) => <FilterChip key={value} selected={kind===value} onClick={() => setKind(kind===value?undefined:value)}>{value}</FilterChip>)}</div><div aria-label="Evidence strength"><FilterChip selected={strength==="strong"} onClick={() => setStrength(strength==="strong"?undefined:"strong")}>Strong evidence</FilterChip><FilterChip selected={strength==="moderate"} onClick={() => setStrength(strength==="moderate"?undefined:"moderate")}>Moderate evidence</FilterChip></div></div>{visible.length ? <div className="evidence-grid">{visible.map((item) => <EvidenceCard key={item.id} item={item} />)}</div> : <EmptyState title="No evidence found" description="Adjust the current query or evidence filters." />}</>; }
