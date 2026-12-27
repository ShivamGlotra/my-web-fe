import { Experience } from "@/types/content";
import styles from "./ExperienceSection.module.scss";
import { formatDuration } from "@/lib/format";
import { Text } from "@/components/Text";
import { Heading } from "@/components/Heading";
import { TagList } from "@/components/Tag";

type ExperienceItemProps = {
  job: Experience;
};

export const ExperienceItem = ({ job }: ExperienceItemProps) => {
  const duration = job?.end ? formatDuration(job.start, job.end) : "null";
  const where = [job?.location, duration].filter(Boolean).join(" · ");

  return (
    <li className={styles.item}>
      <div className={styles.when}>
        <Text size="label" accent>
          {job.start} – {job.end ?? "present"}
        </Text>
        <Text size="small" muted>
          {where}
        </Text>
      </div>

      <div className={styles.details}>
        <hgroup className={styles.titlegroup}>
          <Heading level={3} size="md">
            {job.role}
          </Heading>
          <Text muted>{job.company}</Text>
        </hgroup>

        <ul className={styles.highlights}>
          {job.highlights.map((highlight, index) => (
            <li key={index}>{highlight}</li>
          ))}
        </ul>

        <TagList label="Technologies" tags={job.stack} />
      </div>
    </li>
  );
};
