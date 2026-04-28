import { describe, expect, it } from "vitest";
import { getSocialLinks } from "@/data/data-access/access.data";

describe("Social Links Data Access Layer", () => {
  it("should return link data", () => {
    const sLink = getSocialLinks();

    expect(sLink).toHaveProperty("name");
    expect(sLink).toHaveProperty("path");
    expect(sLink).toHaveProperty("link");
  });

  it("social Links should be an array with at least one string link path", () => {
    const sLinkData = getSocialLinks();

    expect(Array.isArray(sLinkData.name)).toBe(true);
    expect(sLinkData.name.length).toBe(2);
    expect(Array.isArray(sLinkData.path)).toBe(true);
    expect(sLinkData.path.length).toBe(3);
    expect(Array.isArray(sLinkData.link)).toBe(true);
    expect(sLinkData.link.length).toBe(2);

    sLinkData.name.forEach((name: string ) => {
      expect(typeof name).toBe("string");
      expect(name.length).toBeGreaterThan(0)
    });
    
    sLinkData.path.forEach((path: string ) => {
      expect(typeof path).toBe("string");
      expect(path.length).toBeGreaterThan(0)
    });
    
    sLinkData.link.forEach((lnk: string ) => {
      expect(typeof lnk).toBe("string");
      expect(lnk.length).toBeGreaterThan(0)
    });

  }); 
});