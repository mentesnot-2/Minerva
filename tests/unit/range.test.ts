import { describe,expect,it } from "vitest"; import { range } from "../../src/lib/range";
describe("range",()=>{it("creates an end-exclusive sequence",()=>expect(range(2,6)).toEqual([2,3,4,5]));it("does not create negative length arrays",()=>expect(range(4,1)).toEqual([]));});
