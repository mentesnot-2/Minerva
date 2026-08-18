import { render,screen } from "@testing-library/react"; import { describe,expect,it } from "vitest"; import { Progress } from "../../src/components/Progress";
describe("Progress",()=>{it("clamps and announces percentage",()=>{render(<Progress value={140} label="Atlas" />);const bar=screen.getByRole("progressbar",{name:"Atlas: 100%"});expect(bar).toHaveAttribute("aria-valuenow","100");});});
