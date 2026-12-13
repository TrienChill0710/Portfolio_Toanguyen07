import { notFound } from "next/navigation";
import ProjectDetail from "@/components/ProjectDetail/ProjectDetail";
import { PROJECTS, getProject } from "@/data/projects";
import { PROFILE } from "@/data/profile";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} | ${PROFILE.name}`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  if (!getProject(slug)) notFound();
  return <ProjectDetail key={slug} slug={slug} />;
}
