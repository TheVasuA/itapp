// ProjectCard: server component rendering a shadcn Card for the projects index
// grid. The whole card is one link to /projects/{slug}; it shows the icon,
// title, summary, difficulty badge and tags. No client JS required.

import Link from 'next/link';
import * as Icons from 'lucide-react';
import { ArrowRight, type LucideIcon } from 'lucide-react';

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Badge, type BadgeProps } from '@/components/ui/badge';
import { badgeMuted, badgeSoft } from '@/lib/styles';
import type { Project } from '@/lib/types';

function getIcon(name?: string): LucideIcon {
  const lib = Icons as unknown as Record<string, LucideIcon>;
  if (!name) return lib.Layers;
  return lib[name] || lib.Layers;
}

/** Difficulty -> badge style (easy = green, medium = gold, hard = outline). */
function difficultyBadge(difficulty: string): { variant: BadgeProps['variant']; className?: string } {
  const d = difficulty.toLowerCase();
  if (d.startsWith('begin') || d === 'easy') return { variant: 'outline', className: badgeSoft };
  if (d.startsWith('inter') || d === 'medium') return { variant: 'secondary' };
  return { variant: 'outline' };
}

export default function ProjectCard({ project }: { project: Project }) {
  const Icon = getIcon(project.icon);
  const tags = project.tags || [];

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <Card className="flex h-full flex-col motion-safe:transition-all motion-safe:duration-200 group-hover:border-primary/40 group-hover:shadow-md motion-safe:group-hover:-translate-y-0.5">
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <span
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"
              aria-hidden="true"
            >
              <Icon className="h-5 w-5" />
            </span>
            <Badge
              variant={difficultyBadge(project.difficulty).variant}
              className={`${difficultyBadge(project.difficulty).className ?? ''} shrink-0`}
            >
              {project.difficulty}
            </Badge>
          </div>
          <CardTitle className="mt-3 text-base leading-snug">{project.title}</CardTitle>
          <CardDescription className="line-clamp-3">{project.summary}</CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          <div className="flex flex-wrap gap-1.5">
            {tags.slice(0, 4).map((tag) => (
              <Badge key={tag} variant="outline" className={badgeMuted}>
                {tag}
              </Badge>
            ))}
            {tags.length > 4 && <Badge variant="outline">+{tags.length - 4}</Badge>}
          </div>
        </CardContent>
        <CardFooter className="justify-between border-t border-border pt-4 text-sm">
          <span className="font-medium text-primary">View project</span>
          <ArrowRight
            className="h-4 w-4 text-primary motion-safe:transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </CardFooter>
      </Card>
    </Link>
  );
}
