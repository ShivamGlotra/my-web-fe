import { Project } from "@/types/content";
import styles from "./ProjectDetail.module.scss";
import { Text } from "@/components/Text";
import { Heading } from "@/components/Heading";
import { Icon } from "@/components/Icon";
import { MediaFrame } from "@/components/MediaFrame";
import { formatProjectMeta } from "@/lib/format";
import { Link } from "@/components/Link";

export const ProjectHeader = ({ project }: { project: Project }) => {
  return (
    <header className={styles.header}>
      <Link href="/#work" variant="plain" className={styles.back}>
        <Icon name="arrowLeft" /> All projects
      </Link>

      <Text size="label" accent>
        {formatProjectMeta(project)}
      </Text>
      <Heading level={1}>{project.title}</Heading>
      <Text size="lead" muted className={styles.summary}>
        {project.summary}
      </Text>

      <MediaFrame
        image={project.cover}
        ratio="16 / 9"
        sizes="(min-width: 76.25rem) 1140px, 100vw"
        preload
        className={styles.cover}
      />
    </header>
  );
};
