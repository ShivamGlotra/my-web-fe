import { ProjectDetail } from "@/components/ProjectDetail/ProjectDetail";
import { getProjectBySlug, getProjects, getSiteSettings } from "@/lib/contentful";
import { pageMetadata } from "@/lib/metadata";
import { Metadata } from "next";
import { notFound } from "next/navigation";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const generateStaticParams = async () => {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
};

export const generateMetadata = async ({ params }: ProjectPageProps): Promise<Metadata> => {
  const { slug } = await params;
  const [project, site] = await Promise.all([getProjectBySlug(slug), getSiteSettings()]);

  if (!project) return { title: "Project not found" };

  return pageMetadata({
    site,
    title: `${project.title} | ${site.firstName} ${site.lastName}`,
    description: project.summary,
    path: `/projects/${project.slug}`,
  });
};

const ProjectPage = async ({ params }: ProjectPageProps) => {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  return <ProjectDetail project={project} />;
};

export default ProjectPage;
