"use client";
import type { ReactNode } from "react";
export interface Tab { id:string; label:string; content:ReactNode; }
export function Tabs({ tabs, active, onChange, label }: { tabs:Tab[]; active:string; onChange:(id:string) => void; label:string }) { const selected=tabs.find((tab) => tab.id === active) ?? tabs[0]; return <div className="tabs"><div role="tablist" aria-label={label}>{tabs.map((tab) => <button key={tab.id} type="button" role="tab" aria-selected={tab.id === selected.id} aria-controls={`panel-${tab.id}`} id={`tab-${tab.id}`} onClick={() => onChange(tab.id)}>{tab.label}</button>)}</div><section role="tabpanel" id={`panel-${selected.id}`} aria-labelledby={`tab-${selected.id}`}>{selected.content}</section></div>; }
