import {
  Atom,
  Brain,
  Braces,
  ChartColumn,
  CodeXml,
  Coffee,
  Database,
  GitBranch,
  Terminal,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

/* The technology cards on the home page.

   `href` points at a route that exists in this app. Topics that don't have a
   cheat sheet yet are marked `soon: true` — they render as a plain (non
   clickable) card with a "soon" badge instead of linking to a 404.

   The tile icons are lucide glyphs on brand-coloured tiles rather than
   official brand logos (lucide v1 dropped its brand icons). Swap in real
   SVGs here if you need the exact marks. */

export type Topic = {
  slug: string;
  name: string;
  blurb: string;
  count: string;
  /** Tile background: any CSS `background` value. */
  tile: string;
  /** Icon drawn in the tile, or a short text glyph like "JS". */
  icon?: LucideIcon;
  glyph?: string;
  /** Dark glyph for light tiles (e.g. the yellow JavaScript tile). */
  glyphDark?: boolean;
  href?: string;
  soon?: boolean;
  /** Extra words matched by the search box. */
  tags: string[];
};

export const TOPICS: Topic[] = [
  {
    slug: "python",
    name: "Python",
    blurb: "Syntax, functions, data structures, modules and more.",
    count: "12+ cheat sheets",
    tile: "linear-gradient(135deg, #3776ab 0%, #3776ab 50%, #ffd43b 50%, #ffd43b 100%)",
    icon: Braces,
    soon: true,
    tags: ["py", "django", "flask", "pip"],
  },
  {
    slug: "java",
    name: "Java",
    blurb: "Core concepts, OOP, collections, Spring and more.",
    count: "10+ cheat sheets",
    tile: "linear-gradient(135deg, #e11d48, #f97316)",
    icon: Coffee,
    soon: true,
    tags: ["jvm", "spring", "oop", "maven"],
  },
  {
    slug: "html-css",
    name: "HTML / CSS",
    blurb: "Tags, selectors, flexbox, grid, responsive design and more.",
    count: "15+ cheat sheets",
    tile: "linear-gradient(135deg, #e34f26, #f97316)",
    icon: CodeXml,
    href: "/cheatsheets/html",
    tags: ["markup", "flexbox", "grid", "animation", "responsive"],
  },
  {
    slug: "react",
    name: "React",
    blurb: "Components, JSX, hooks, state, routing and more.",
    count: "15+ cheat sheets",
    tile: "linear-gradient(135deg, #0ea5e9, #22d3ee)",
    icon: Atom,
    href: "/cheatsheets/react",
    tags: ["jsx", "hooks", "context", "components", "state"],
  },
  {
    slug: "javascript-react",
    name: "JavaScript / React",
    blurb: "ES6+, DOM, async, React hooks, components and more.",
    count: "14+ cheat sheets",
    tile: "#f7df1e",
    glyph: "JS",
    glyphDark: true,
    href: "/cheatsheets/javascript",
    tags: ["js", "es6", "dom", "promise", "hooks", "jsx"],
  },
  {
    slug: "sql",
    name: "SQL",
    blurb: "Queries, joins, functions, indexes and more.",
    count: "10+ cheat sheets",
    tile: "linear-gradient(135deg, #2563eb, #38bdf8)",
    icon: Database,
    soon: true,
    tags: ["database", "postgres", "mysql", "join"],
  },
  {
    slug: "linux",
    name: "Linux",
    blurb: "Commands, permissions, file system, processes and more.",
    count: "8+ cheat sheets",
    tile: "linear-gradient(135deg, #1f2937, #4b5563)",
    icon: Terminal,
    soon: true,
    tags: ["bash", "shell", "unix", "cli"],
  },
  {
    slug: "git",
    name: "Git & GitHub",
    blurb: "Commands, workflows, branches, pull requests and more.",
    count: "10+ cheat sheets",
    tile: "linear-gradient(135deg, #f05033, #fb923c)",
    icon: GitBranch,
    soon: true,
    tags: ["version control", "merge", "rebase", "pr"],
  },
  {
    slug: "ai-ml",
    name: "AI / ML",
    blurb: "Libraries, models, data processing, training and more.",
    count: "8+ cheat sheets",
    tile: "linear-gradient(135deg, #8b5cf6, #c084fc)",
    icon: Brain,
    soon: true,
    tags: ["machine learning", "pytorch", "tensorflow", "llm"],
  },
  {
    slug: "data-science",
    name: "Data Science",
    blurb: "Pandas, NumPy, visualization, Jupyter and more.",
    count: "8+ cheat sheets",
    tile: "linear-gradient(135deg, #0d9488, #2dd4bf)",
    icon: ChartColumn,
    soon: true,
    tags: ["pandas", "numpy", "jupyter", "matplotlib"],
  },
  {
    slug: "algo-trading",
    name: "Algo Trading",
    blurb: "Strategies, indicators, backtesting, Python & more.",
    count: "6+ cheat sheets",
    tile: "linear-gradient(135deg, #f43f5e, #fb7185)",
    icon: TrendingUp,
    soon: true,
    tags: ["quant", "backtest", "indicators", "finance"],
  },
];

/** The chips under the hero search box. */
export const POPULAR_SEARCHES = [
  "Python",
  "JavaScript",
  "Git",
  "SQL",
  "Linux",
  "React",
];

/** Matches a topic against the free-text search box. */
export function matchesTopic(topic: Topic, query: string) {
  const q = query.trim().toLowerCase();
  if (q === "") return true;
  const haystack = [topic.name, topic.blurb, topic.slug, ...topic.tags]
    .join(" ")
    .toLowerCase();
  return haystack.includes(q);
}
