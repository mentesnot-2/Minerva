import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { absolutizeSocialImages } from "./lib/socialMetadata";
import "../app/globals.css";

const root=document.getElementById("root");
if(!root) throw new Error("Minerva root element is missing");
absolutizeSocialImages(document,window.location.origin);
createRoot(root).render(<StrictMode><App /></StrictMode>);
