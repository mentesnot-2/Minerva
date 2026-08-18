import { render,screen } from "@testing-library/react"; import { describe,expect,it } from "vitest"; import { HealthIndicator } from "../../src/components/HealthIndicator";
describe("HealthIndicator",()=>{it("does not rely on color alone",()=>{render(<HealthIndicator health="blocked" />);expect(screen.getByText("Blocked")).toBeVisible();});});
