// Projects Access Layer — pure, synchronous resolution of project slugs and
// route enumeration, plus build-time validation of project data integrity.

import { projects } from '@/content/projects';
import { getLanguages } from '@/lib/content';
import type { Project } from '@/lib/types';

/** Returns all registered projects. */
export function getProjects(): Project[] {
  return projects;
}

/** Returns a single project by slug, or null if not found. */
export function getProject(slug: string): Project | null {
  return projects.find((p) => p.slug === slug) || null;
}

/** Returns an array of all registered project slugs. */
export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}

/** One-time validation flag. */
let projectsValidated = false;

/** Run project validation once per process (memoized). */
export function ensureValidProjects(): void {
  if (!projectsValidated) {
    validateProjects();
    projectsValidated = true;
  }
}

/**
 * Validate every project's design graph and stack links. Throws (failing the
 * build) naming the offending project slug/edge or languageKey.
 */
export function validateProjects(): boolean {
  const languageKeys = new Set(getLanguages());

  for (const project of projects) {
    const { slug, design, stack } = project;

    // Every edge endpoint must reference an existing node id.
    const nodeIds = new Set((design?.nodes || []).map((n) => n.id));
    for (const edge of design?.edges || []) {
      if (!nodeIds.has(edge.from)) {
        throw new Error(
          `[projects:${slug}] edge references non-existent node "${edge.from}" (from)`
        );
      }
      if (!nodeIds.has(edge.to)) {
        throw new Error(
          `[projects:${slug}] edge references non-existent node "${edge.to}" (to)`
        );
      }
    }

    // Every node's layer must be declared in design.layers.
    const layerSet = new Set(design?.layers || []);
    for (const node of design?.nodes || []) {
      if (!layerSet.has(node.layer)) {
        throw new Error(
          `[projects:${slug}] node "${node.id}" has undeclared layer "${node.layer}"`
        );
      }
    }

    // Every non-null TechRef.languageKey must be a registered language.
    for (const layer of stack || []) {
      for (const tech of layer.techs || []) {
        if (tech.languageKey != null && !languageKeys.has(tech.languageKey)) {
          throw new Error(
            `[projects:${slug}] TechRef "${tech.name}" has unknown languageKey "${tech.languageKey}"`
          );
        }
      }
    }
  }
  return true;
}
