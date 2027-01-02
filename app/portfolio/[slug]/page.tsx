import { Metadata } from "next";
import { notFound } from "next/navigation";
import projects from "@/data/projects";
import CaseStudy from "@/components/case-study/CaseStudy";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found — Fuaad Abdullah",
    };
  }

  return {
    title: `${project.title} — Fuaad Abdullah`,
    description: project.tagline,
    alternates: { canonical: `/portfolio/${slug}` },
    openGraph: {
      url: `/portfolio/${slug}`,
      title: `${project.title} — Fuaad Abdullah`,
      description: project.tagline,
      images: [`/portfolio/${slug}/opengraph-image`],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Fuaad Abdullah`,
      description: project.tagline,
      images: [`/portfolio/${slug}/twitter-image`],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps): Promise<React.JSX.Element> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return <CaseStudy project={project} />;
}
