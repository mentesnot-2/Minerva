"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { primaryNavigation, secondaryNavigation } from "../navigation/routes";
import { searchBy } from "../lib/search";
import { Modal } from "./Modal";
export function CommandPalette({ open, onClose }: { open:boolean; onClose:() => void }) { const [query,setQuery]=useState(""); const inputRef=useRef<HTMLInputElement>(null); const navigate=useNavigate(); const items=useMemo(() => searchBy([...primaryNavigation,...secondaryNavigation],query,(item) => `${item.label} ${item.description}`),[query]); useEffect(() => { if(open) inputRef.current?.focus(); },[open]); const go=(href:string) => { onClose(); setQuery(""); navigate(href); }; return <Modal open={open} onClose={onClose} title="Go to"><label className="command-search"><span className="sr-only">Search pages</span><input ref={inputRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pages and actions…" /></label><div className="command-results">{items.map((item) => <button type="button" key={item.href} onClick={() => go(item.href)}><span aria-hidden="true">{item.symbol}</span><span><strong>{item.label}</strong><small>{item.description}</small></span></button>)}</div></Modal>; }
