import {
  CircleCheckBig,
  Search,
  Smartphone,
  Zap,
  type LucideIcon,
} from "lucide-react";

/** The four-up strip under the cheat sheet grid on the home page. */
export type Feature = {
  icon: LucideIcon;
  name: string;
  copy: string;
};

export const FEATURES: Feature[] = [
  {
    icon: Zap,
    name: "Fast & Lightweight",
    copy: "Optimized for speed and performance with a clean, minimal design.",
  },
  {
    icon: Search,
    name: "Powerful Search",
    copy: "Find exactly what you need in seconds.",
  },
  {
    icon: Smartphone,
    name: "Mobile Friendly",
    copy: "Learn on any device, anywhere, anytime.",
  },
  {
    icon: CircleCheckBig,
    name: "SEO Optimized",
    copy: "Unique pages for each cheat sheet to help you find us easily.",
  },
];
