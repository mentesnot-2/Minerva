import { render,screen } from "@testing-library/react"; import { describe,expect,it } from "vitest"; import { Badge } from "../../src/components/Badge";
describe("Badge",()=>{it("applies semantic tone styling",()=>{render(<Badge tone="warning">At risk</Badge>);expect(screen.getByText("At risk")).toHaveClass("badge-warning");});});
