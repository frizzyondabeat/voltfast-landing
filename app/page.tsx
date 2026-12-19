import { getV2Release } from 'lib/utils';
import { IgnitionSequence } from '@/components/landing/ignition-sequence';
import { CTA } from 'components/landing/cta';
import { Features } from 'components/landing/features';
import { Hero } from 'components/landing/hero';
import { HomeClient } from 'components/landing/home-client';
import { ScrollNavbar } from 'components/landing/scroll-navbar';
import { ScrollReveal } from 'components/landing/scroll-reveal';
import { TechStack } from 'components/landing/tech-stack';
import { TerminalDemo } from 'components/landing/terminal-demo';
import { MainLayout } from 'components/layout/main-layout';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

/** FAQ structured data; `pkg` is the package spec the commands run. */
const faqJsonLd = (pkg: string) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is Voltfast CLI?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Voltfast CLI is a zero-config command-line tool that sets up an existing frontend project. It detects your framework and installs and configures Tailwind CSS, ESLint, Prettier, Husky, Commitlint, shadcn/ui and a test runner the way that framework’s official guides do, so you can start shipping features without manual configuration.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do I install and use Voltfast?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `Run "npx ${pkg} setup" (or "pnpx ${pkg} setup" / "bunx ${pkg} setup") inside your project. Voltfast detects your framework and configures the tooling for it. Add --yes to skip the prompts, for example in CI.`,
      },
    },
    {
      '@type': 'Question',
      name: 'What frameworks does Voltfast support?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Voltfast supports Next.js, Vite (React), React Router and Remix v2, Astro, Nuxt, Vue, SvelteKit, Svelte, Angular, SolidStart and Solid. Support beyond Next.js and Vite is in the v2 beta (npx @frizzyondabeat/volt-fast@beta setup). Other frameworks, like Qwik or Lit, get a safe framework-neutral setup.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is Voltfast free and open source?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Voltfast is completely free and open source under the MIT license. The source code is available on GitHub at github.com/frizzyondabeat/volt-fast.',
      },
    },
    {
      '@type': 'Question',
      name: 'How is Voltfast different from create-next-app?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Starters like create-next-app, create-vite or ng new generate a new project. Voltfast runs inside an existing project, new or old, and wires up the developer toolchain around it: Tailwind CSS, ESLint, Prettier, git hooks, shadcn/ui, tests and TypeScript import aliases.',
      },
    },
    {
      '@type': 'Question',
      name: 'What does Voltfast automatically configure?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Voltfast installs and configures Tailwind CSS 4 with your framework’s integration, ESLint 9 with TypeScript rules and your framework’s plugin, Prettier with Tailwind and import-sort plugins, Husky and Commitlint, shadcn/ui where it is officially supported, TypeScript path aliases, and Vitest, Jest or Cypress.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can Voltfast rename my files to match a naming convention?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Run "npx @frizzyondabeat/volt-fast fix-filenames" to scan a project and rename every source file to kebab-case, camelCase, PascalCase, or snake_case, rewriting every import, export, and require that points at the renamed files. Files your framework needs by name, like Next.js page.tsx or SvelteKit +page.svelte, are never renamed, and alias imports and imports inside .vue, .svelte and .astro files are rewritten too.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I run Voltfast in CI?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Every command runs unattended with --yes, validates without changing anything with --check, and prints a stable JSON report with --json. Exit codes are 0 for success, 1 when issues are found and 2 for a usage error. "volt-fast doctor" gives a read-only health report of the whole project.',
      },
    },
  ],
});

export default async function Home() {
  // v2 commands carry @beta until 2.0.0 is on npm's latest tag.
  const { pkg } = await getV2Release();
  return (
    <>
      <ScrollNavbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(pkg)) }}
      />
      <HomeClient>
        <MainLayout>
          <ScrollReveal>
            <Hero />
          </ScrollReveal>
          <ScrollReveal>
            <TechStack />
          </ScrollReveal>
          <ScrollReveal>
            <TerminalDemo pkg={pkg} />
          </ScrollReveal>
          <ScrollReveal>
            <Features />
          </ScrollReveal>
          <ScrollReveal>
            <IgnitionSequence pkg={pkg} />
          </ScrollReveal>
          <ScrollReveal>
            <CTA pkg={pkg} />
          </ScrollReveal>
        </MainLayout>
      </HomeClient>
    </>
  );
}
