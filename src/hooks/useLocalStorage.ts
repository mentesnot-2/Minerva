"use client";
import { useCallback, useEffect, useState } from "react";
import { readJson, writeJson } from "../lib/storage";
export function useLocalStorage<T>(key: string, initial: T) { const [value,setValue]=useState(initial); useEffect(() => setValue(readJson(localStorage,key,initial)),[key,initial]); const update=useCallback((next:T) => { setValue(next); writeJson(localStorage,key,next); },[key]); return [value,update] as const; }
