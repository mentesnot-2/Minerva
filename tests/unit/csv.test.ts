import { describe,expect,it } from "vitest"; import { toCsv } from "../../src/lib/csv";
describe("toCsv",()=>{it("writes a header and rows",()=>expect(toCsv([{name:"Atlas",count:3}], ["name","count"])).toBe("name,count\nAtlas,3"));it("escapes commas and quotes",()=>expect(toCsv([{note:'A, "quoted" value'}],["note"])).toContain('"A, ""quoted"" value"'));});
