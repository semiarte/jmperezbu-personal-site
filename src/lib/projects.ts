import fs from "fs";
import path from "path";
import yaml from "js-yaml";
import { ProjectData } from "@/types";

const projectsDirectory = path.join(
  process.cwd(),
  "src",
  "content",
  "projects"
);

export function getProjectFiles() {
  return fs.readdirSync(projectsDirectory);
}

export function getProjectBySlug(slug: string): ProjectData | null {
  const filePath = path.join(projectsDirectory, `${slug}.yml`);
  
  if (!fs.existsSync(filePath)) {
    return null;
  }

  const fileContent = fs.readFileSync(filePath, "utf-8");
  const data = yaml.load(fileContent) as Record<string, unknown>;

  return {
    slug,
    ...data,
  } as ProjectData;
}

export function getAllProjects(): ProjectData[] {
  const files = getProjectFiles();

  const projects = files.map((file) => {
    const slug = file.replace(/\.yml$/, "");
    return getProjectBySlug(slug);
  });

  // Filter out null values (projects that couldn't be loaded)
  return projects.filter((project): project is ProjectData => project !== null);
}