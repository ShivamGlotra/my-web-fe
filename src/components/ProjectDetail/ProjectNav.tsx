import { ProjectCard } from "@/components/Projects";
import { Section } from "@/components/Section";
import { getProjects } from "@/lib/contentful";
import styles from "./ProjectDetail.module.scss";

export const ProjectNav = async ({ slug }: { slug: string }) => {
  const projects = await getProjects();
  const index = projects.findIndex((p) => p.slug === slug);

  // Less than 3 projects, no need to show navigation
  if (index === -1 || projects.length < 3) return null;

  const previous = projects.at(index - 1)!;
  const next = projects[(index + 1) % projects.length];

  return (
    <Section id="more-projects" tone="band" title="More projects">
      <ul className={styles.nav}>
        <ProjectCard project={previous} variant="compact" label="Previous project" />
        <ProjectCard project={next} variant="compact" label="Next project" />
      </ul>
    </Section>
  );
};
