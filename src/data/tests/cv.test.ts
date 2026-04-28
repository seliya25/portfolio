import { describe, it, expect } from "vitest";
import { getCV } from "@/data/data-access/access.data";

describe("Download File Data Access Layer", () => {

  it("should return valid download data", () => {
    const download = getCV();

    expect(download).toHaveProperty("icon");
    expect(download).toHaveProperty("file");
  });

  it("icon should be a non-empty string", () => {
    const download = getCV();
    expect(typeof download.icon).toBe("string");
    expect(download.icon.length).toBeGreaterThan(0);
  });

  it("file should be a non-empty string", () => {
    const download = getCV();
    expect(typeof download.file).toBe("string");
    expect(download.file.length).toBeGreaterThan(0);
  });

});
