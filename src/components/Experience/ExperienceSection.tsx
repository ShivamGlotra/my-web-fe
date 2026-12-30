import styles from "./ExperienceSection.module.scss";
import { ExperienceItem } from "./ExperienceItem";
import { getExperience } from "@/lib/contentful";
import { Section } from "@/components/Section";

export const ExperienceSection = async () => {
  const experiences = await getExperience();

  const roles = experiences.filter((job) => job.kind === "developer").sort((a, b) => b.start.localeCompare(a.start)); // newest first

  if (roles.length === 0) return null;

  const title = "My Professional Background"; // fetch from contentful

  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={title}
      intro="Experience across software engineering roles at startups and large enterprises, alongside leadership and team management experience."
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
