import { describe,expect,it } from "vitest"; import { groupBy } from "../../src/lib/group";
describe("groupBy",()=>{it("retains input order inside groups",()=>{const grouped=groupBy([{type:"a",id:1},{type:"b",id:2},{type:"a",id:3}],item=>item.type);expect(grouped.get("a")?.map(item=>item.id)).toEqual([1,3]);});});
