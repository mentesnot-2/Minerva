"use client";
import { useEffect, useRef } from "react";
export function useFocusReturn(active: boolean) { const previous=useRef<HTMLElement|null>(null); useEffect(() => { if(active) previous.current=document.activeElement as HTMLElement; else previous.current?.focus(); },[active]); }
