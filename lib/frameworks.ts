/**
 * The frameworks Voltfast CLI supports, and what it sets up for each.
 * Mirrors docs/frameworks.md in the CLI repo
 * (https://github.com/frizzyondabeat/volt-fast/blob/main/docs/frameworks.md):
 * update both together. Used by the Supported Stacks page, the docs
 * introduction, the docs table of contents and the search index.
 */

export type Framework = {
  /** Anchor id on /docs/supported-stacks. */
  slug: string;
  name: string;
  /** How Voltfast recognizes the project. */
  detectedBy: string;
  tailwind: string;
  eslint: string;
  tests: string;
  shadcn: { supported: boolean; note?: string };
  /** Files `fix-filenames` never renames. */
  protectedFiles: string;
};

export const FRAMEWORKS: Framework[] = [
  {
    slug: 'nextjs',
    name: 'Next.js',
    detectedBy: 'next.config.* or the next dependency',
    tailwind: '@tailwindcss/postcss in postcss.config.mjs',
    eslint: 'React, React Hooks and @next/eslint-plugin-next (Core Web Vitals)',
    tests: 'Vitest, Jest (next/jest), Cypress E2E',
    shadcn: { supported: true },
    protectedFiles:
      'App Router special files (page, layout, route, loading, error, not-found, icon, ...) under app/, middleware, proxy and instrumentation, everything under pages/',
  },
  {
    slug: 'vite-react',
    name: 'Vite (React)',
    detectedBy: 'vite.config.* or the vite dependency, with react',
    tailwind: '@tailwindcss/vite plugin in vite.config',
    eslint: 'React, React Hooks',
    tests: 'Vitest, Jest, Cypress component testing',
    shadcn: { supported: true },
    protectedFiles: 'nothing: routes are defined in code',
  },
  {
    slug: 'react-router',
    name: 'React Router & Remix v2',
    detectedBy: 'react-router.config.*, @react-router/dev or @remix-run/dev',
    tailwind: '@tailwindcss/vite plugin in vite.config',
    eslint: 'React, React Hooks',
    tests: 'Vitest (React Testing Library), Cypress E2E',
    shadcn: { supported: true, note: '@/* points at app/' },
    protectedFiles:
      'everything under app/routes/, app/root, app/routes, app/entry.client, app/entry.server',
  },
  {
    slug: 'astro',
    name: 'Astro',
    detectedBy: 'astro.config.* or the astro dependency',
    tailwind: '@tailwindcss/vite under vite.plugins in astro.config',
    eslint: 'eslint-plugin-astro, plus React rules for React islands',
    tests: 'Vitest (getViteConfig), Cypress E2E',
    shadcn: { supported: true, note: 'for React islands' },
    protectedFiles:
      'everything under src/pages/, [param] files, src/middleware, src/env.d.ts, content and live config files',
  },
  {
    slug: 'nuxt',
    name: 'Nuxt',
    detectedBy: 'nuxt.config.* or the nuxt dependency',
    tailwind: '@tailwindcss/vite and the CSS entry, both in nuxt.config',
    eslint: 'eslint-plugin-vue, auto-imports understood',
    tests: 'Vitest (@nuxt/test-utils), Cypress E2E',
    shadcn: { supported: false, note: 'shadcn-vue is a community port' },
    protectedFiles:
      'pages/, layouts/, middleware/, plugins/ and server/ (with or without the Nuxt 4 app/ prefix), app.vue, error.vue',
  },
  {
    slug: 'vue',
    name: 'Vue',
    detectedBy: 'the vue dependency (Vite)',
    tailwind: '@tailwindcss/vite plugin in vite.config',
    eslint: 'eslint-plugin-vue, TypeScript in <script lang="ts">',
    tests: 'Vitest (@vue/test-utils), Cypress component testing',
    shadcn: { supported: false, note: 'shadcn-vue is a community port' },
    protectedFiles: 'nothing: Vue Router maps routes in code',
  },
  {
    slug: 'sveltekit',
    name: 'SvelteKit',
    detectedBy: 'the @sveltejs/kit dependency',
    tailwind: '@tailwindcss/vite plugin in vite.config',
    eslint: 'eslint-plugin-svelte, TypeScript in <script lang="ts">',
    tests: 'Vitest (@testing-library/svelte), Cypress E2E',
    shadcn: { supported: false, note: 'shadcn-svelte is a community port' },
    protectedFiles:
      'every + file (+page, +layout, +server, ...), src/params/, src/hooks, src/app.html, src/service-worker',
  },
  {
    slug: 'svelte',
    name: 'Svelte',
    detectedBy: 'svelte.config.* or the svelte dependency (Vite)',
    tailwind: '@tailwindcss/vite plugin in vite.config',
    eslint: 'eslint-plugin-svelte',
    tests: 'Vitest (@testing-library/svelte), Cypress component testing',
    shadcn: { supported: false },
    protectedFiles: 'nothing',
  },
  {
    slug: 'angular',
    name: 'Angular',
    detectedBy: 'angular.json or the @angular/core dependency',
    tailwind: '@tailwindcss/postcss in .postcssrc.json',
    eslint: 'angular-eslint for TypeScript and templates',
    tests:
      'Vitest through ng test (Karma projects are moved over), Cypress E2E',
    shadcn: { supported: false },
    protectedFiles:
      'files angular.json points at: src/main.ts, src/styles.*, src/index.html, src/environments/, server.ts',
  },
  {
    slug: 'solidstart',
    name: 'SolidStart',
    detectedBy: 'the @solidjs/start dependency',
    tailwind: '@tailwindcss/vite in vite.config (v2) or app.config (v1)',
    eslint: 'eslint-plugin-solid',
    tests: 'Vitest (@solidjs/testing-library), Cypress E2E',
    shadcn: { supported: false, note: 'solid-ui is a community port' },
    protectedFiles:
      'everything under src/routes/, [param] files, src/app, src/entry-client, src/entry-server',
  },
  {
    slug: 'solid',
    name: 'Solid',
    detectedBy: 'the solid-js dependency (Vite)',
    tailwind: '@tailwindcss/vite plugin in vite.config',
    eslint: 'eslint-plugin-solid',
    tests: 'Vitest (@solidjs/testing-library), Cypress E2E',
    shadcn: { supported: false },
    protectedFiles: 'nothing',
  },
];

/** What happens on a framework Voltfast does not recognize. */
export const UNKNOWN_FRAMEWORKS = [
  {
    slug: 'vite-other',
    name: 'Other Vite projects',
    examples: 'Qwik, Lit, Preact, vanilla TypeScript',
    description:
      'Detected as “Vite (no React)”. Tailwind goes in through the Vite plugin (a vite.config is created if the project has none), ESLint gets the shared TypeScript and filename rules, and Vitest runs in jsdom with the project’s own Vite plugins. No React rules, React Testing Library or shadcn/ui.',
  },
  {
    slug: 'no-framework',
    name: 'No recognized framework',
    examples: 'Express, Ember, a custom webpack build',
    description:
      'The generic setup. Tailwind’s import goes into your existing entry stylesheet, and setup tells you which Tailwind integration to add for your build tool. React rules and shadcn/ui only apply when the project depends on react, and fix-filenames protects every framework’s special files to be safe.',
  },
];
