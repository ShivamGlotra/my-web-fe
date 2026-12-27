import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Heading } from "@/components/Heading";
import { TagList } from "@/components/Tag";
import { STATUS_LABELS, CATEGORY_LABELS, formatYearMonth } from "@/lib/format";
import { Project } from "@/types/content";
import styles from "./ProjectDetail.module.scss";

export const ProjectDetailsCard = ({ project }: { project: Project }) => {
  const { github, live } = project.links ?? {};

  const rows = [
    { label: "Status", value: STATUS_LABELS[project.status] },
    { label: "Type", value: CATEGORY_LABELS[project.category] },
    { label: "Completed", value: project.date && formatYearMonth(project.date) },
    { label: "Activity", value: project.stat },
  ].filter((row) => row.value);

  return (
    <aside className={styles.details} aria-labelledby="details">
      <Card className={styles.detailsCard}>
        <Heading level={2} size="md" id="details">
          Project details
        </Heading>

        <dl className={styles.rows}>
          {rows.map((row) => (
            <div key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>

        <TagList label="Tech stack" tags={project.stack} />

        {github && (
          <Button href={github} iconEnd="arrowUpRight">
            GitHub
          </Button>
        )}
        {live && (
          <Button href={live} variant="secondary" iconEnd="arrowUpRight">
            Live site
          </Button>
        )}
      </Card>
    </aside>
  );
};
