// src/app/[slug]/page.tsx

import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/data/projects";
import ProjectDetailClient from "@/app/components/sections/ProjectDetailClient";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailClient project={project} />;
}