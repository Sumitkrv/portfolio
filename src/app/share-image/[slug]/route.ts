import { projects } from "@/data/projects";
import { createShareImage } from "@/lib/share-image";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);

  if (!project) return new Response(null, { status: 404 });
  return createShareImage(project);
}
