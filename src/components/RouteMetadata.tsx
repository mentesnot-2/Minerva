"use client";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
const titles:Record<string,string>={"/":"Overview","/projects":"Projects","/evidence":"Evidence","/decisions":"Decisions","/planning":"Planning","/analytics":"Analytics","/team":"Team","/inbox":"Inbox","/settings":"Settings","/help":"Help"};
export function RouteMetadata(){const {pathname}=useLocation();useEffect(()=>{const section=pathname.startsWith("/projects/")?"Project":titles[pathname]??"Not found";document.title=`${section} · Minerva`;},[pathname]);return null;}
