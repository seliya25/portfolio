import { describe, expect, it } from "vitest";
import { getNavLinks } from "@/data/data-access/access.data";

describe("Navigation Links Data Access Layer", () => {
  it("should return link data", () => {
    const link = getNavLinks();

    expect(link).toHaveProperty("links");
    expect(link).toHaveProperty("refs");
  });

  it("Links should be an array with at least one string link path", () => {
    const linkData = getNavLinks();

    expect(Array.isArray(linkData.links)).toBe(true);
    expect(linkData.links.length).toBe(5);
    expect(Array.isArray(linkData.refs)).toBe(true);
    expect(linkData.refs.length).toBe(4);

    linkData.links.forEach((lnk: string ) => {
      expect(typeof lnk).toBe("string");
      expect(lnk.length).toBeGreaterThan(0)
    });

  }); 
});