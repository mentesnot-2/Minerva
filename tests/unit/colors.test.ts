import { describe,expect,it } from "vitest"; import { isHexColor,withAlpha } from "../../src/lib/colors";
describe("colors",()=>{it("recognizes complete hex colors",()=>{expect(isHexColor("#12aBcF")).toBe(true);expect(isHexColor("#fff")).toBe(false);});it("adds a clamped alpha channel",()=>{expect(withAlpha("#112233",.5)).toBe("#11223380");expect(withAlpha("#112233",2)).toBe("#112233ff");});});
