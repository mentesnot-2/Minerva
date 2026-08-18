"use client";
import { useEffect, useRef } from "react";
export function useEventListener<K extends keyof WindowEventMap>(type: K, listener: (event: WindowEventMap[K]) => void): void { const saved=useRef(listener); useEffect(() => { saved.current=listener; }); useEffect(() => { const handler=(event:WindowEventMap[K]) => saved.current(event); window.addEventListener(type,handler); return () => window.removeEventListener(type,handler); },[type]); }
