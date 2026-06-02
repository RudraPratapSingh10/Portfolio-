/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  title: string;
  description: string[];
  skillsUsed: string[];
  githubUrl: string;
}

export interface Education {
  degree: string;
  institution: string;
  timeline: string;
  additionalInfo?: string;
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level: number }[]; // level in percentage for progress bars
}

export interface Stats {
  yearsOfAnalysis: number;
  datasetsProcessed: number;
  activeDashboards: number;
}

export interface ResumeData {
  name: string;
  role: string;
  roleDescription: string;
  email: string;
  linkedin: string;
  github: string;
  bestAchievement: {
    highlight: string;
    description: string;
  };
  skillCategories: SkillCategory[];
  projects: Project[];
  stats: Stats;
  education: Education[];
  certifications: string[];
}
