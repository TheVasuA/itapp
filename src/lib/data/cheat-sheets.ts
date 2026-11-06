/** The cheat sheets that actually exist as routes in this app. Drives the
 *  header's "Cheat Sheets" dropdown, the footer links and the chips in each
 *  page's doc header. */
export const CHEAT_SHEETS = [
  {
    name: "HTML",
    href: "/cheatsheets/html",
    blurb: "Structure, elements, forms, tables, links and media.",
  },
  {
    name: "CSS",
    href: "/cheatsheets/css",
    blurb: "Selectors, box model, flexbox, grid and responsive design.",
  },
  {
    name: "JavaScript",
    href: "/cheatsheets/javascript",
    blurb: "Syntax, types, functions, the DOM, errors and async.",
  },
  {
    name: "React",
    href: "/cheatsheets/react",
    blurb: "Components, JSX, hooks, state, fetching and more.",
  },
  {
    name: "Animation",
    href: "/cheatsheets/animation",
    blurb: "CSS transitions, keyframes and animate.css classes.",
  },
] as const;

/** Plain `string[]` view of the routes above, for `.includes(pathname)`. */
export const CHEAT_SHEET_ROUTES: string[] = CHEAT_SHEETS.map(
  (sheet) => sheet.href
);
