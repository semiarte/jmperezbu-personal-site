export interface ProjectData {
  title: string;
  description: string;
  technologies: string[];
  thumbnail: string;
  demoUrl?: string;
  repoUrl?: string;
  category: string;
  slug: string;
}

export interface SkillData {
  name: string;
  level: number;
  relatedProjects?: string[];
}

export interface SkillCategoryData {
  name: string;
  skills: SkillData[];
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface NavigationLink {
  label: string;
  path: string;
  isActive?: boolean;
}
