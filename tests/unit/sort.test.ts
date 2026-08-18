import { describe,expect,it } from "vitest"; import { compareValues,sortBy } from "../../src/lib/sort";
describe("sorting",()=>{it("sorts without mutating input",()=>{const input=[{n:2},{n:1}];expect(sortBy(input,item=>item.n)).toEqual([{n:1},{n:2}]);expect(input[0].n).toBe(2);});it("reverses descending comparisons",()=>expect(compareValues("a","b","desc")).toBeGreaterThan(0));});
