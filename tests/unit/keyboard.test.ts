import { describe,expect,it } from "vitest"; import { isEditableTarget,matchesShortcut } from "../../src/lib/keyboard";
describe("keyboard helpers",()=>{it("detects editable elements",()=>expect(isEditableTarget(document.createElement("input"))).toBe(true));it("matches platform modifiers",()=>expect(matchesShortcut(new KeyboardEvent("keydown",{key:"k",ctrlKey:true}),"k")).toBe(true));});
