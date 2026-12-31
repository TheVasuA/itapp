// Projects index — responsive grid of ProjectCards plus WebSite/ItemList JSON-LD.

import { getProjects } from '@/lib/projects';
import { buildMetadata, buildCollectionJsonLd } from '@/lib/seo';
import ProjectCard from '@/components/projects/ProjectCard';
import JsonLd from '@/components/seo/JsonLd';
import { Badge } from '@/components/ui/badge';
import { badgeSoft } from '@/lib/styles';

export const metadata = buildMetadata({
  title: 'Real-World Software Projects',
  description:
    'Real-world software projects with recommended tech stacks and system-design diagrams — learn how production systems are architected.',
  path: '/projects',
  ogType: 'website',
  keywords: [
    'software projects',
    'system design examples',
    'tech stack',
    'architecture diagrams',
    'project ideas',
    'full-stack projects',
  ],
});

export default function ProjectsPage() {
  const projects = getProjects();

  const jsonLd = buildCollectionJsonLd({
    name: 'Real-World Software Projects',
    description:
      'Real-world software projects with recommended tech stacks and system-design diagrams.',
    path: '/projects',
    items: projects.map((p) => ({
      name: p.title,
      path: `/projects/${p.slug}`,
    })),
  });

  return (
    <div>
      <JsonLd data={jsonLd} />
      <section className="relative overflow-hidden border-b border-border">
        <div aria-hidden="true" className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-12 sm:py-16">
          <Badge variant="outline" className={`${badgeSoft} mb-4 tabular-nums`}>
            {projects.length} projects
          </Badge>
          <h1 className="text-4xl font-extrabold sm:text-5xl">Projects</h1>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
            Study real-world systems: each project pairs a recommended tech stack with a
            server-rendered system-design diagram.
          </p>
        </div>
      </section>
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-4 px-4 py-10 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
