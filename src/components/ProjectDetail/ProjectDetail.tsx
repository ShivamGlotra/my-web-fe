import { Container } from "@/components/Container";
import { ProjectContent } from "@/components/ProjectDetail/ProjectContent";
import { ProjectDetailsCard } from "@/components/ProjectDetail/ProjectDetailsCard";
import { ProjectHeader } from "@/components/ProjectDetail/ProjectHeader";
import { ProjectNav } from "@/components/ProjectDetail/ProjectNav";
import type { Project } from "@/types/content";
import styles from "./ProjectDetail.module.scss";

export const ProjectDetail = ({ project }: { project: Project }) => {
  return (
    <>
      <Container>
        <article>
          <ProjectHeader project={project} />
          <div className={styles.body}>
            <ProjectDetailsCard project={project} />
            <ProjectContent project={project} />
          </div>
        </article>
      </Container>
      <ProjectNav slug={project.slug} />
    </>
  );
};
