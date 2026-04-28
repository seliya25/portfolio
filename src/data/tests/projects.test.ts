import { describe, it, expect } from "vitest";
import { getProjects } from "@/data/data-access/access.data";

describe("Projects access layer", () => {
  
  it("should return project data as an array", () => {
    const projects = getProjects();

    expect(Array.isArray(projects)).toBe(true);
    expect(projects.length).toBeGreaterThan(0);
  });

  it("each project should have required properties", () => {
    const projects = getProjects();

    projects.forEach((project) => {
      expect(project).toHaveProperty("title");
      expect(project).toHaveProperty("description");
      expect(project).toHaveProperty("images");
      expect(project).toHaveProperty("tools");
    });
  });

  it("each project should contain valid string data", () => {
    const projects = getProjects();

    projects.forEach((project) => {
      // title
      expect(typeof project.title).toBe("string");
      expect(project.title.length).toBeGreaterThan(0);

      // description
      expect(typeof project.description).toBe("string");
      expect(project.description.length).toBeGreaterThan(0);
    });
  });

  it("images should be an array of strings", () => {
    const projects = getProjects();

    projects.forEach((project) => {
      expect(Array.isArray(project.images)).toBe(true);

      project.images.forEach((img: string) => {
        expect(typeof img).toBe("string");
        expect(img.length).toBeGreaterThan(0);
      });
    });
  });

  it("tools should be an array of strings", () => {
    const projects = getProjects();

    projects.forEach((project) => {
      expect(Array.isArray(project.tools)).toBe(true);
      expect(project.tools.length).toBeGreaterThan(0);

      project.tools.forEach((tool: string) => {
        expect(typeof tool).toBe("string");
        expect(tool.length).toBeGreaterThan(0);
      });
    });
  });

});
