import "server-only";
import { cache } from "react";
import type {
  About,
  ContactContent,
  Experience,
  Hero,
  Principle,
  Project,
  SiteSettings,
  SkillGroup,
} from "@/types/content";

import * as data from "./placeholder-data";

export const getSiteSettings = cache(async (): Promise<SiteSettings> => data.siteSettings);

export const getHero = cache(async (): Promise<Hero> => data.hero);

export const getAbout = cache(async (): Promise<About> => data.about);

export const getSkillGroups = cache(async (): Promise<SkillGroup[]> => data.skillGroups);

export const getProjects = cache(async (): Promise<Project[]> => data.projects);

export const getExperiences = cache(async (): Promise<Experience[]> => data.experience);

export const getContactContent = cache(async (): Promise<ContactContent> => data.contact);

export const getPrinciples = cache(async (): Promise<Principle[]> => data.principles);

export const getProjuctBySlug = cache(async (slug: string): Promise<Project | null> => {
  const projects = await getProjects();
  return projects.find((project) => project.slug === slug) ?? null;
});
