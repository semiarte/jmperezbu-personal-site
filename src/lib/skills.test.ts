import { describe, it, expect } from "vitest";
import {
  getAllSkillCategories,
  getSkillByName,
  getSkillCategoryBySlug,
} from "./skills";

describe("Skills Data Loading", () => {
  describe("getAllSkillCategories", () => {
    it("should load all skill categories", () => {
      const categories = getAllSkillCategories();
      expect(categories.length).toBeGreaterThan(0);
      expect(categories).toBeInstanceOf(Array);
    });

    it("should have at least 4 categories", () => {
      const categories = getAllSkillCategories();
      expect(categories.length).toBeGreaterThanOrEqual(4);
    });

    it("each category should have a name and skills array", () => {
      const categories = getAllSkillCategories();
      categories.forEach((category) => {
        expect(category).toHaveProperty("name");
        expect(category).toHaveProperty("skills");
        expect(Array.isArray(category.skills)).toBe(true);
      });
    });
  });

  describe("getSkillCategoryBySlug", () => {
    it("should return null for non-existent category", () => {
      const result = getSkillCategoryBySlug("nonexistent");
      expect(result).toBeNull();
    });

    it("should load frontend skills correctly", () => {
      const result = getSkillCategoryBySlug("frontend");
      expect(result).not.toBeNull();
      expect(result?.name).toBe("Frontend");
      expect(result?.skills.length).toBeGreaterThan(0);
    });
  });

  describe("getSkillByName", () => {
    it("should return null for non-existent skill", () => {
      const result = getSkillByName("nonexistent-skill");
      expect(result).toBeNull();
    });

    it("should find React skill", () => {
      const result = getSkillByName("React");
      expect(result).not.toBeNull();
      expect(result?.skill.name).toBe("React");
      expect(result?.category.name).toBe("Frontend");
    });

    it("should find skill case-insensitively", () => {
      const result1 = getSkillByName("react");
      const result2 = getSkillByName("REACT");
      expect(result1).not.toBeNull();
      expect(result2).not.toBeNull();
    });
  });
});