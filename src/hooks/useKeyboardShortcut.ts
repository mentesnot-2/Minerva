"use client";
import { useEffect } from "react";
import { isEditableTarget, matchesShortcut } from "../lib/keyboard";
export function useKeyboardShortcut(key: string, callback: () => void, options: { modifier?:boolean; allowInInputs?:boolean } = {}): void { const { modifier=true,allowInInputs=false }=options; useEffect(() => { const handler=(event:KeyboardEvent) => { if(!allowInInputs && isEditableTarget(event.target)) return; if(matchesShortcut(event,key,modifier)){ event.preventDefault(); callback(); } }; window.addEventListener("keydown",handler); return () => window.removeEventListener("keydown",handler); },[key,callback,modifier,allowInInputs]); }
