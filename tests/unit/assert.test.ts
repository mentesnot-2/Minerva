import { describe,expect,it } from "vitest"; import { invariant } from "../../src/lib/assert";
describe("invariant",()=>{it("keeps truthy conditions",()=>expect(()=>invariant(true,"no")).not.toThrow());it("explains failed conditions",()=>expect(()=>invariant(false,"missing project")).toThrow("missing project"));});
