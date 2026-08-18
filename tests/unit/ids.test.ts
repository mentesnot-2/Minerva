import { describe,expect,it } from "vitest"; import { createId,slugify } from "../../src/lib/ids";
describe("identifiers",()=>{it("creates URL-safe slugs",()=>expect(slugify("  Café Research  ")).toBe("cafe-research"));it("uses the requested prefix",()=>expect(createId("New Project",()=>.5)).toMatch(/^new-project-/));});
