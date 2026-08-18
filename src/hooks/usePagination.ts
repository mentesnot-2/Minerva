"use client";
import { useMemo, useState } from "react";
export function usePagination<T>(items: T[], pageSize = 10) { const [page,setPage]=useState(1); const pageCount=Math.max(1,Math.ceil(items.length/pageSize)); const safePage=Math.min(page,pageCount); const visible=useMemo(() => items.slice((safePage-1)*pageSize,safePage*pageSize),[items,pageSize,safePage]); return { page:safePage,pageCount,items:visible,next:() => setPage((value) => Math.min(value+1,pageCount)),previous:() => setPage((value) => Math.max(value-1,1)),setPage }; }
