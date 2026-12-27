import { Heading } from "@/components/Heading";
import type { Project } from "@/types/content";
import styles from "./ProjectDetail.module.scss";
import { Text } from "@/components/Text";

export const ProjectContent = ({ project }: { project: Project }) => {
  const { overview, highlights, learned = [] } = project;

  return (
    <div className={styles.content}>
      {overview && (
        <section aria-labelledby="overview">
          <Heading level={2} size="lg" id="overview">
            Overview
          </Heading>
          <Text className={styles.overview}>{overview}</Text>
        </section>
      )}
      <ListSection id="highlights" title="Highlights" items={highlights} />
      <ListSection id="learned" title="What I learned" items={learned} />
    </div>
  );
};

type ListSectionProps = {
  id: string;
  title: string;
  items: string[];
};

const ListSection = ({ id, title, items }: ListSectionProps) => {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby={id}>
      <Heading level={2} size="lg" id={id}>
        {title}
      </Heading>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
};
