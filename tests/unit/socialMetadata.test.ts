import { describe,expect,it } from "vitest";
import { absolutizeSocialImages } from "../../src/lib/socialMetadata";

describe("social metadata",()=>{it("derives absolute preview URLs from the active host",()=>{document.head.innerHTML='<meta property="og:image" content="/og.png" data-absolute-social-image>';absolutizeSocialImages(document,"https://minerva.example");expect(document.querySelector("meta")?.getAttribute("content")).toBe("https://minerva.example/og.png");});});
