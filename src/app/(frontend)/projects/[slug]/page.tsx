import { sanityFetch } from "@/sanity/lib/live";
import { PROJECT_QUERY } from "@/sanity/lib/queries";
import { notFound } from "next/navigation";
import { Project } from "@/components/Project";
import type { Metadata } from "next";
import { client } from "@/sanity/lib/client";
import { PROJECTS_SLUGS_QUERY } from "@/sanity/lib/queries";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { data: project } = await sanityFetch({
    query: PROJECT_QUERY,
    params
  });

  return {
    title: project?.title
      ? `Milan Portfolio - ${project.title}`
      : "Milan Portfolio"
  };
}

export async function generateStaticParams() {
  const slugs = await client.fetch(PROJECTS_SLUGS_QUERY);
  return slugs
    .filter((s): s is { slug: string } => s.slug !== null)
    .map((s) => ({ slug: s.slug }));
}

export default async function Page({ params }: Props) {
  const { data: project } = await sanityFetch({
    query: PROJECT_QUERY,
    params
  });

  if (!project) {
    notFound();
  }

  return (
    <div className="container mx-auto grid grid-cols-1 pt-24 md:pt-20 xl:pt-28 pb-12 px-4 sm:px-6 w-full min-h-dvh">
      <Project {...project} />
    </div>
  );
}
