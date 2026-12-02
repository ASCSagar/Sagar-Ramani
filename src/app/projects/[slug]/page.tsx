import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectCaseStudyView } from "@/components/projects/case-study/project-case-study-view";
import type { BreadcrumbItem } from "@/components/shared/breadcrumbs";
import {
  getAdjacentProjects,
  getPlatformModules,
  getProjectBySlug,
  getPublishedProjects,
  getRelatedProjects,
} from "@/data/projects";
import { siteConfig } from "@/data/site-config";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildProjectJsonLd,
} from "@/lib/seo";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPublishedProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return buildPageMetadata({
      title: "Project Not Found",
      description: "The requested project case study could not be found.",
      path: `/projects/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: project.seo?.title ?? project.title,
    description: project.seo?.description ?? project.shortDescription,
    path: `/projects/${project.slug}`,
    ogType: "article",
    image: `${siteConfig.siteUrl}/projects/${project.slug}/opengraph-image`,
  });
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const parentPlatform = project.parentPlatformSlug
    ? getProjectBySlug(project.parentPlatformSlug)
    : undefined;
  const modules =
    project.kind === "platform" ? getPlatformModules(project.slug) : [];
  const relatedProjects = getRelatedProjects(project);
  const { previous, next } = getAdjacentProjects(project.slug);

  const breadcrumbItems: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    ...(parentPlatform
      ? [
          {
            label: parentPlatform.title,
            href: `/projects/${parentPlatform.slug}`,
          },
        ]
      : []),
    { label: project.title },
  ];

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: `${siteConfig.siteUrl}/` },
    { name: "Projects", url: `${siteConfig.siteUrl}/projects` },
    ...(parentPlatform
      ? [
          {
            name: parentPlatform.title,
            url: `${siteConfig.siteUrl}/projects/${parentPlatform.slug}`,
          },
        ]
      : []),
    {
      name: project.title,
      url: `${siteConfig.siteUrl}/projects/${project.slug}`,
    },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbJsonLd, buildProjectJsonLd(project)]),
        }}
      />
      <ProjectCaseStudyView
        project={project}
        parentPlatform={parentPlatform}
        modules={modules}
        relatedProjects={relatedProjects}
        previous={previous}
        next={next}
        breadcrumbItems={breadcrumbItems}
      />
    </>
  );
}
