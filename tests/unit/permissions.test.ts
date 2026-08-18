import { describe,expect,it } from "vitest"; import { can } from "../../src/lib/permissions";
describe("permissions",()=>{it("keeps stakeholder access read-only",()=>{expect(can("stakeholder","read")).toBe(true);expect(can("stakeholder","write")).toBe(false);});it("allows administrators to manage",()=>expect(can("admin","manage")).toBe(true));});
