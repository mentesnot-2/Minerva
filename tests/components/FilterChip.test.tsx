import { render,screen } from "@testing-library/react"; import { describe,expect,it } from "vitest"; import { FilterChip } from "../../src/components/FilterChip";
describe("FilterChip",()=>{it("exposes toggle state",()=>{render(<FilterChip selected>Strong</FilterChip>);expect(screen.getByRole("button",{name:"Strong"})).toHaveAttribute("aria-pressed","true");});});
