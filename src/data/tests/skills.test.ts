import { describe, it, expect } from "vitest";
import { getSkills } from "@/data/data-access/access.data";

describe("Skills access layer", () => {
    it("should return valid skill data", () => {
        const skills = getSkills();

        expect(skills).toHaveProperty("languages");
        expect(skills).toHaveProperty("frameworks");
        expect(skills).toHaveProperty("tools");
        expect(skills).toHaveProperty("lnIcons");
        expect(skills).toHaveProperty("framIcons");
        expect(skills).toHaveProperty("toolIcons");
    });

    it("should be in a array", () => {
        const skills = getSkills();

        expect(Array.isArray(skills.languages)).toBe(true);
        expect(Array.isArray(skills.frameworks)).toBe(true);
        expect(Array.isArray(skills.tools)).toBe(true);
        expect(Array.isArray(skills.lnIcons)).toBe(true);
        expect(Array.isArray(skills.framIcons)).toBe(true);
        expect(Array.isArray(skills.toolIcons)).toBe(true);
    });

    it("should contain string data", () => {
        const skills = getSkills();

        skills.languages.forEach((language: string) => {
            expect(typeof language).toBe("string");
            expect(language.length).greaterThan(0);
        });
        
        skills.frameworks.forEach((framework: string) => {
            expect(typeof framework).toBe("string");
            expect(framework.length).greaterThan(0);
        });
        
        skills.tools.forEach((tool: string) => {
            expect(typeof tool).toBe("string");
            expect(tool.length).greaterThan(0);
        });
        
        skills.lnIcons.forEach((icon: string) => {
            expect(typeof icon).toBe("string");
            expect(icon.length).greaterThan(0);
        });
        
        skills.framIcons.forEach((icon: string) => {
            expect(typeof icon).toBe("string");
            expect(icon.length).greaterThan(0);
        });
        
        skills.toolIcons.forEach((icon: string) => {
            expect(typeof icon).toBe("string");
            expect(icon.length).greaterThan(0);
        });
    });
}); 

