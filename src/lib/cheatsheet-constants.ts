/* Site-wide constants shared by the layout, the home page and the docs
   pages. Values that describe *content* live in lib/data/. */

/** Id of the hero search field. The header's search button focuses it. */
export const SEARCH_INPUT_ID = "dc-search-input";

/** In-page anchor of the "Popular Cheat Sheets" section on the home page. */
export const SHEETS_ANCHOR = "cheat-sheets";

/** In-page anchor of the footer, used by the "About" nav link. */
export const ABOUT_ANCHOR = "about";

/** Anchor of the hero heading, used when the search button is pressed on a
 *  route that has no search field. */
export const HERO_ANCHOR = "dc-hero-title";

/** Repository behind the GitHub button in the header and footer. */
export const GITHUB_URL = "https://github.com/acchou/html-css-cheat-sheet";

/** Target of the two "browse everything" calls to action. It points at the
 *  most complete cheat sheet in this app. */
export const BROWSE_ALL = "/cheatsheets/html";

/** Base path for the cheat-sheet section (namespaced to avoid colliding with
 *  the tutorial `/[language]` routes that own bare top-level slugs). */
export const CHEATSHEETS_BASE = "/cheatsheets";
