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

import { cacheLife } from "next/cache";
import {
  mapAbout,
  mapHero,
  mapSiteSettings,
  mapContact,
  mapExperience,
  mapProjects,
  mapPrinciple,
  mapSkillGroup,
} from "@/lib/contentful/mapper";
import { fetchSiteSettings } from "@/lib/contentful/queries/singleton/siteSettings";
import { fetchHero } from "@/lib/contentful/queries/singleton/hero";
import { fetchAbout } from "@/lib/contentful/queries/singleton/about";
import { fetchSkillGroups } from "@/lib/contentful/queries/collections/skillGroups";
import { fetchProjects } from "@/lib/contentful/queries/collections/projects";
import { fetchExperience } from "@/lib/contentful/queries/collections/experience";
import { fetchContact } from "@/lib/contentful/queries/singleton/contact";
import { fetchPrinciples } from "@/lib/contentful/queries/collections/principles";

export const getSiteSettings = async (): Promise<SiteSettings> => {
  "use cache";
  cacheLife("hours");

  return mapSiteSettings(await fetchSiteSettings());
};

export const getHero = async (): Promise<Hero> => {
  "use cache";
  cacheLife("hours");

  return mapHero(await fetchHero());
};

export const getAbout = async (): Promise<About> => {
  "use cache";
  cacheLife("hours");

  return mapAbout(await fetchAbout());
};

export const getContactContent = async (): Promise<ContactContent> => {
  "use cache";
  cacheLife("hours");

  return mapContact(await fetchContact());
};

export const getSkillGroups = async (): Promise<SkillGroup[]> => {
  "use cache";
  cacheLife("hours");

  return (await fetchSkillGroups()).map(mapSkillGroup);
};

export const getProjects = async (): Promise<Project[]> => {
  "use cache";
  cacheLife("hours");

  return (await fetchProjects()).map(mapProjects);
};

export const getExperience = async (): Promise<Experience[]> => {
  "use cache";
  cacheLife("hours");

  return (await fetchExperience()).map(mapExperience);
};

export const getPrinciples = async (): Promise<Principle[]> => {
  "use cache";
  cacheLife("hours");

  return (await fetchPrinciples()).map(mapPrinciple);
};

export const getProjectBySlug = cache(async (slug: string): Promise<Project | null> => {
  const projects = await getProjects();
  return projects.find((project) => project.slug === slug) ?? null;
});
