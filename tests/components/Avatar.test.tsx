import { render,screen } from "@testing-library/react"; import { describe,expect,it } from "vitest"; import { Avatar } from "../../src/components/Avatar";
describe("Avatar",()=>{it("provides the full name to assistive technology",()=>{render(<Avatar person={{name:"Amara Kebede",initials:"AK",color:"#ffffff"}} />);expect(screen.getByRole("img",{name:"Amara Kebede"})).toHaveTextContent("AK");});});
