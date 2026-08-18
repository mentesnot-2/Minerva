import { describe,expect,it } from "vitest"; import { setSearchParam } from "../../src/lib/url";
describe("setSearchParam",()=>{it("adds and removes encoded query values",()=>{expect(setSearchParam("/projects","q","atlas review")).toBe("/projects?q=atlas+review");expect(setSearchParam("/projects?q=atlas","q")).toBe("/projects");});});
