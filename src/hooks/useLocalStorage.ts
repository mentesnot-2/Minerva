"use client";
import { useCallback, useState } from "react";
import { readJson, writeJson } from "../lib/storage";
export function useLocalStorage<T>(key: string, initial: T) { const [value,setValue]=useState<T>(() => typeof window === "undefined" ? initial : readJson(localStorage,key,initial)); const update=useCallback((next:T) => { setValue(next); writeJson(localStorage,key,next); },[key]); return [value,update] as const; }
