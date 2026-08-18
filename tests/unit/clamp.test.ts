import { describe,expect,it } from "vitest"; import { clamp } from "../../src/lib/clamp";
describe("clamp",()=>{it("preserves values inside the range",()=>expect(clamp(4,0,10)).toBe(4));it("limits both boundaries",()=>{expect(clamp(-2,0,10)).toBe(0);expect(clamp(18,0,10)).toBe(10);});it("rejects inverted ranges",()=>expect(()=>clamp(1,4,2)).toThrow(RangeError));});
