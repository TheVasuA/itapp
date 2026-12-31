/* Technology labels shown in the cheat-sheet sidebar's "Tech" panel.

   Each cheat-sheet route maps to the tags a visitor is most likely
   associating with that sheet. The keys cover every route that renders
   ContentsSidebar (/html, /css, /javascript, /animation, /tools); a route
   that is missing simply hides the panel. */

export const ROUTE_TECH: Readonly<Record<string, readonly string[]>> = {
  "/cheatsheets/html": ["HTML5", "Semantic markup", "Forms", "Accessibility", "SEO"],
  "/cheatsheets/css": ["CSS3", "Selectors", "Flexbox", "Grid", "Responsive design"],
  "/cheatsheets/javascript": ["JavaScript", "ES2024", "DOM", "Async / await", "React"],
  "/cheatsheets/animation": ["CSS animation", "Keyframes", "Transitions", "animate.css"],
  "/cheatsheets/tools": ["DevTools", "Matrix", "Calculators"],
};