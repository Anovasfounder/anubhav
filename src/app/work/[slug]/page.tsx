import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content";

export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return (
    <main className="stub">
      <h1>{project.title}</h1>
      <p>The full story of this project is still being written.</p>
      <Link href="/#work" className="btn btn-white">Back to work</Link>
    </main>
  );
}
