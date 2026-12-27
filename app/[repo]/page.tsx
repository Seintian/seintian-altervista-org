import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteData, getProjectSlug } from "@/lib/data";
import { ProjectType } from "@/types/portfolio";
import enLocales from "@/lib/locales/en.json";
import ProjectClientPage from "./ProjectClientPage";

function readLocaleString(path: string): string | undefined {
  const parts = path.split(".");
  let current: unknown = enLocales;
  for (const part of parts) {
    if (current && typeof current === "object" && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return typeof current === "string" ? current : undefined;
}

export function generateStaticParams() {
  return siteData.projects.map((project) => ({
    repo: getProjectSlug(project),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ repo: string }>;
}): Promise<Metadata> {
  const { repo } = await params;
  const project = siteData.projects.find((p) => getProjectSlug(p) === repo);

  if (!project) {
    return { title: "Project not found | Christian Santarelli" };
  }

  const title = readLocaleString(project.titleKey) || repo;
  const description = (readLocaleString(project.descriptionKey) || "").replace(/`/g, "");

  return {
    title: `${title} | Christian Santarelli`,
    description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ repo: string }>;
}) {
  const { repo } = await params;
  const index = siteData.projects.findIndex((p) => getProjectSlug(p) === repo);

  if (index === -1) {
    notFound();
  }

  const project = siteData.projects[index] as ProjectType;
  const prevProject = index > 0 ? siteData.projects[index - 1] : undefined;
  const nextProject =
    index < siteData.projects.length - 1 ? siteData.projects[index + 1] : undefined;

  return (
    <ProjectClientPage
      project={project}
      prev={
        prevProject
          ? { slug: getProjectSlug(prevProject), titleKey: prevProject.titleKey }
          : undefined
      }
      next={
        nextProject
          ? { slug: getProjectSlug(nextProject), titleKey: nextProject.titleKey }
          : undefined
      }
    />
  );
}
