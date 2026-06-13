import fs from "fs";
import path from "path";
import yaml from "js-yaml";
import { SkillCategoryData, SkillData } from "@/types";

const skillsDirectory = path.join(
  process.cwd(),
  "src",
  "content",
  "skills"
);

export function getSkillCategoryFiles() {
  return fs.readdirSync(skillsDirectory);
}

export function getSkillCategoryBySlug(slug: string): SkillCategoryData | null {
  const filePath = path.join(skillsDirectory, `${slug}.yml`);
  
  if (!fs.existsSync(filePath)) {
    return null;
  }

  const fileContent = fs.readFileSync(filePath, "utf-8");
  const data = yaml.load(fileContent) as Record<string, unknown>;

  return {
    name: data.name as string,
    skills: (data.skills || []) as SkillCategoryData["skills"],
  };
}

export function getAllSkillCategories(): SkillCategoryData[] {
  const files = getSkillCategoryFiles();

  const categories = files.map((file) => {
    const slug = file.replace(/\.yml$/, "");
    return getSkillCategoryBySlug(slug);
  });

  // Filter out null values
  return categories.filter((category): category is SkillCategoryData => category !== null);
}

// Get skill by name across all categories
export function getSkillByName(skillName: string): { category: SkillCategoryData; skill: SkillData } | null {
  const categories = getAllSkillCategories();
  
  for (const category of categories) {
    const skill = category.skills.find(s => s.name.toLowerCase() === skillName.toLowerCase());
    if (skill) {
      return { category, skill };
    }
  }
  
  return null;
}