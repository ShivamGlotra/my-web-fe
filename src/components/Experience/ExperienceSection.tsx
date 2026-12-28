import styles from "./ExperienceSection.module.scss";
import { ExperienceItem } from "./ExperienceItem";
import { getExperience } from "@/lib/contentful";
import { Section } from "@/components/Section";

export const ExperienceSection = async () => {
  const experiences = await getExperience();

  const roles = experiences.filter((job) => job.kind === "developer").sort((a, b) => b.start.localeCompare(a.start)); // newest first

  if (roles.length === 0) return null;

  const title = "Three developer roles since 2025"; // fetch from contentful

  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={title}
      intro="Collaborating with cross-functional teams to build and ship scalable web, mobile, and backend solutions"
      tone="band"
    >
      <ol className={styles.list}>
        {roles.map((job) => (
          <ExperienceItem key={job.id} job={job} />
        ))}
      </ol>
    </Section>
  );
};
