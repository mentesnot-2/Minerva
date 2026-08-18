import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "../app/globals.css";

const root=document.getElementById("root");
if(!root) throw new Error("Minerva root element is missing");
createRoot(root).render(<StrictMode><App /></StrictMode>);
