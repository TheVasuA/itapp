import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

/**
 * Vitest configuration for the Dev Learning Platform.
 *
 * - `@vitejs/plugin-react` enables the JSX transform for component tests.
 * - `jsdom` provides a browser-like DOM for React Testing Library.
 * - `setupFiles` registers jest-dom matchers (e.g. `toBeInTheDocument`).
 * - The `@/*` alias mirrors `tsconfig.json` (`@/* -> ./src/*`).
 *
 * The codebase is now TypeScript, so the include globs and setup file are
 * `.ts`/`.tsx`. (The previous `jsxInJs` plugin — which pre-transformed JSX in
 * `.js` files for Rollup's SSR parser — is no longer needed and was removed.)
 */
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    include: [
      "src/**/*.{test,spec}.{js,jsx,ts,tsx}",
      "tests/**/*.{test,spec}.{js,jsx,ts,tsx}",
    ],
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
