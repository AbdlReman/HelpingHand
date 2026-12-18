import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { projectImage } from "@/lib/images";
import { PROJECTS, SITE } from "@/lib/constants";

import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Charity Projects in Pakistan",
  description: `Explore WASH, orphan education, medical camps, food support, orphan care, and livelihood projects by ${SITE.name}.`,
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Community Projects Across Pakistan"
        subtitle="Choose a cause to support. Every donation is directed to a specific project across Pakistan."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-sm"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={projectImage(project.imageKey)}
                  alt={`${project.title}: ${project.description}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-semibold tracking-wide text-gold-deep uppercase">
                  {project.short}
                </p>
                <h2 className="font-display mt-1 text-2xl text-forest-deep">
                  {project.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
                <Link
                  href={`/donate?project=${project.id}`}
                  className="btn-primary mt-5 self-start !py-2.5 text-sm"
                >
                  Donate to this project
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
