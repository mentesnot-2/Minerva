import { describe,expect,it } from "vitest"; import { formatDuration,minutesBetween } from "../../src/lib/time";
describe("time",()=>{it("calculates non-negative minutes",()=>expect(minutesBetween("2026-08-18T10:00:00Z","2026-08-18T11:30:00Z")).toBe(90));it("formats hours and minutes",()=>{expect(formatDuration(90)).toBe("1h 30m");expect(formatDuration(0)).toBe("0m");});});
