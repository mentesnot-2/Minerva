import { describe,expect,it } from "vitest"; import { includesEveryToken,parseQuery } from "../../src/lib/query";
describe("query parsing",()=>{it("normalizes whitespace and case",()=>expect(parseQuery("  Atlas   REVIEW ")).toEqual(["atlas","review"]));it("requires every term",()=>expect(includesEveryToken("Atlas evidence review",["atlas","review"])).toBe(true));});
