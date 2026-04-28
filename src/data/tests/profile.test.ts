import { describe, it, expect } from "vitest";
import { getProfile } from "@/data/data-access/access.data";

describe("Profile Data Access Layer", () => {
  it("should return valid profile data", () => {
    const profile = getProfile();

    expect(profile).toHaveProperty("name");
    expect(profile).toHaveProperty("title");
    expect(profile).toHaveProperty("bio");
    expect(profile).toHaveProperty("profileImage");
  });

  it("profileImage should be an array with at least one image path", () => {
    const profile = getProfile();

    expect(Array.isArray(profile.profileImage)).toBe(true);
    expect(profile.profileImage.length).toBeGreaterThan(0);

    profile.profileImage.forEach(imagePath => {
      expect(typeof imagePath).toBe("string");
      expect(imagePath.length).toBeGreaterThan(0);
    });
  });
});
