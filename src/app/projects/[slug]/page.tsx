import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { ProjectCaseStudy } from "@/components/sections/project-case-study";
import { portfolio } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import { absoluteSiteUrl } from "@/lib/site";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params: ProjectPageProps["params"]) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const project = await getProject(params);
  return pageMetadata({
    title: `${project.title} Case Study | ${portfolio.name}`,
    description: project.description,
    path: `/projects/${project.slug}`,
    shareImage: `/share-image/${project.slug}`,
    imageAlt: `${project.title} case study on ${portfolio.name}’s portfolio`,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProject(params);
  const otherProject = projects.find(({ slug }) => slug !== project.slug);
  const projectUrl = absoluteSiteUrl(`/projects/${project.slug}`);
  const homeUrl = absoluteSiteUrl("/");
  const websiteId = absoluteSiteUrl("/#website");
  const workId = projectUrl && `${projectUrl}#source-code`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "SoftwareSourceCode",
              "@id": workId,
              name: project.title,
              description: project.description,
              url: project.repository ?? projectUrl,
              codeRepository: project.repository,
              image: absoluteSiteUrl(project.screenshots[0].src),
            },
            ...(homeUrl && projectUrl && workId && websiteId
              ? [
                  {
                    "@type": "WebPage",
                    "@id": `${projectUrl}#case-study`,
                    url: projectUrl,
                    name: `${project.title} Case Study`,
                    description: project.description,
                    inLanguage: "en-IN",
                    isPartOf: { "@id": websiteId },
                    mainEntity: { "@id": workId },
                    breadcrumb: { "@id": `${projectUrl}#breadcrumb` },
                    relatedLink: project.demo,
                  },
                  {
                    "@type": "BreadcrumbList",
                    "@id": `${projectUrl}#breadcrumb`,
                    itemListElement: [
                      {
                        "@type": "ListItem",
                        position: 1,
                        name: "Portfolio",
                        item: homeUrl,
                      },
                      {
                        "@type": "ListItem",
                        position: 2,
                        name: project.title,
                        item: projectUrl,
                      },
                    ],
                  },
                ]
              : []),
          ],
        }}
      />
      <ProjectCaseStudy project={project} otherProject={otherProject} />
    </>
  );
}
