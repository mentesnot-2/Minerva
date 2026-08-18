import { describe,expect,it } from "vitest"; import { riskBand,riskScore } from "../../src/lib/risk";
describe("risk",()=>{it("combines likelihood and impact",()=>expect(riskScore({likelihood:4,impact:5})).toBe(20));it("maps score thresholds",()=>{expect(riskBand(5)).toBe("low");expect(riskBand(12)).toBe("high");expect(riskBand(20)).toBe("critical");});});
