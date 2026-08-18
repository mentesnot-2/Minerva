import { describe,expect,it } from "vitest"; import { average,median,percentage } from "../../src/lib/math";
describe("math",()=>{it("handles empty collections",()=>{expect(average([])).toBe(0);expect(median([])).toBe(0);});it("calculates central values",()=>{expect(average([2,4,6])).toBe(4);expect(median([9,1,5,3])).toBe(4);});it("protects zero totals",()=>expect(percentage(3,0)).toBe(0));});
