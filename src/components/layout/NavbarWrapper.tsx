// NavbarWrapper -- server component that resolves language data grouped by
// category from the content registry and passes it to the client MainNavbar.

import { getCategories, getLanguagesByCategory } from '@/lib/content';
import type { MenuCategory } from '@/lib/types';
import MainNavbar from '@/components/navigation/MainNavbar';

const NAV_LABELS: Record<string, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  mobile: 'Mobile',
  systems: 'Systems',
  scripting: 'Scripting',
  data: 'Data',
  'database-sql': 'SQL Databases',
  'database-nosql': 'NoSQL & Query Languages',
};

export default function NavbarWrapper() {
  const categories = getCategories();
  const languagesByCategory = getLanguagesByCategory();

  const menuData: MenuCategory[] = categories
    .filter((cat) => (languagesByCategory[cat.key]?.length ?? 0) > 0)
    .map((cat) => ({
      key: cat.key,
      label: NAV_LABELS[cat.key] ?? cat.label,
      navLabel: cat.label,
      languages: languagesByCategory[cat.key].map((meta) => ({
        key: meta.key,
        label: meta.label,
        tagline: meta.tagline,
        color: meta.color,
      })),
    }));

  return <MainNavbar menuData={menuData} />;
}