import { BetaNotice } from 'components/docs/beta-notice';
import { ScrollReveal } from 'components/landing/scroll-reveal';
import { CopyButton } from 'components/ui/copy-button';
import { getV2Release } from 'lib/utils';
import { Metadata } from 'next';

const DESCRIPTION =
  'VoltFast configures Tailwind CSS, ESLint, Prettier, Husky, shadcn/ui and tests for 11 frameworks, renames files safely, finds unused assets and runs in CI.';

export const metadata: Metadata = {
  title: 'Features — What VoltFast CLI Configures',
  description: DESCRIPTION,
  alternates: {
    canonical: '/docs/features',
  },
  openGraph: {
    title: 'Features — What VoltFast CLI Configures | VoltFast',
    description: DESCRIPTION,
    url: '/docs/features',
  },
  twitter: {
    title: 'Features — What VoltFast CLI Configures | VoltFast',
    description: DESCRIPTION,
  },
};

type Feature = {
  id: string;
  title: string;
  description: string;
  command?: string;
};

const FEATURES: Feature[] = [
  {
    id: 'framework-aware',
    title: 'Every Framework, Its Own Way',
    description:
      'Detects Next.js, Vite, React Router, Astro, Nuxt, Vue, SvelteKit, Svelte, Angular, SolidStart or Solid and follows that framework’s official guides: the right Tailwind integration, its ESLint plugin, Prettier support for its component files and its recommended test runner. Other frameworks get a safe, framework-neutral setup.',
  },
  {
    id: 'automatic-tooling',
    title: 'Automatic Tooling',
    description:
      'Installs Tailwind CSS 4, ESLint 9 (flat config), Prettier, Husky git hooks (lint-staged on the files you commit) and Commitlint with your package manager, and writes every config file, so you never hand-edit a postcss.config or eslint.config again. Safe to run again.',
    command: 'setup',
  },
  {
    id: 'format-and-lint',
    title: 'Format & Lint',
    description:
      'typescript-eslint, your framework’s ESLint plugin (React, Vue, Svelte, Astro, Angular or Solid), a filename-convention rule, and Prettier with import sorting and prettier-plugin-tailwindcss. Existing configs are kept.',
  },
  {
    id: 'shadcn-ui',
    title: 'Shadcn UI Integration',
    description:
      'Sets up the import alias and runs shadcn init on frameworks shadcn/ui officially supports: Next.js, Vite, React Router and Astro. It is opt-in, because shadcn’s installer is interactive.',
    command: 'setup --tools shadcn',
  },
  {
    id: 'typescript-aliases',
    title: 'TypeScript Path Aliases',
    description:
      'Adds an @/* import alias to tsconfig.json (pointing at src/, or app/ for React Router) so you can import from @/components instead of ../../../components.',
  },
  {
    id: 'fix-filenames',
    title: 'Filename Convention Enforcement',
    description:
      'Renames every source file to kebab-case, camelCase, PascalCase or snake_case and rewrites every import that pointed at it, including alias imports and imports inside .vue, .svelte and .astro files. Files your framework needs by name (Next.js page.tsx, SvelteKit +page.svelte, Nuxt pages/) are never renamed.',
    command: 'fix-filenames',
  },
  {
    id: 'test-scaffolding',
    title: 'Test Runner Scaffolding',
    description:
      'Adds Vitest, Jest or Cypress, whichever your framework supports, following its official testing guide: the config, an example test and the package.json scripts. Angular projects move from Karma to Vitest through ng test.',
    command: 'test',
  },
  {
    id: 'doctor',
    title: 'Project Health Check',
    description:
      'doctor reports what is configured, missing or inconsistent: lockfiles, TypeScript, ESLint, Prettier, Tailwind, tests, Husky hooks that call missing scripts, filename violations and unused assets. Read-only, with a fix for each finding.',
    command: 'doctor',
  },
  {
    id: 'scan-assets',
    title: 'Unused Asset Cleanup',
    description:
      'Finds images and fonts in public/, static/ or assets/ that nothing references, and deletes them on request. Every file is checked again right before deletion, and favicons are always kept.',
    command: 'scan-assets',
  },
  {
    id: 'ci',
    title: 'Built for CI',
    description:
      'Every command runs unattended with --yes, validates in read-only mode with --check, and prints a stable JSON report with --json. Exit codes tell your pipeline exactly what happened: 0 clean, 1 issues found, 2 usage error.',
    command: 'doctor --json',
  },
];

export default async function FeaturesPage() {
  const { pkg } = await getV2Release();
  return (
    <div className="flex w-full flex-col items-start gap-[96px]">
      <ScrollReveal>
        <section
          className="flex w-full flex-col items-start gap-[48px]"
          id="features"
        >
          <h1 className="font-['Space_Grotesk'] text-[48px] leading-[1.1] font-bold tracking-[-3px] text-white md:text-[60px] md:leading-[60px]">
            Key <span className="text-[#b8f600]">Features</span>
          </h1>

          <p className="max-w-[672px] text-[18px] leading-[1.6] text-[#c3caac] md:text-[20px]">
            Everything VoltFast configures and checks for you, adapted to the
            framework you use.
          </p>

          <BetaNotice>
            Framework support beyond Next.js and Vite, doctor, scan-assets and
            CI mode are in the v2 beta, so the commands below use{' '}
            <code className="font-mono text-white">@beta</code>. Without it, npx
            installs the stable v1.
          </BetaNotice>

          <div className="grid w-full grid-cols-1 gap-[24px] md:grid-cols-2">
            {FEATURES.map((feature) => (
              <div
                key={feature.id}
                id={feature.id}
                className="flex h-full flex-col gap-[16px] rounded-[16px] border border-white/5 bg-[#1c1b1b] p-[32px]"
              >
                <h2 className="text-[18px] leading-[28px] font-bold text-[#e5e2e1]">
                  {feature.title}
                </h2>
                <p className="text-[14px] leading-[22.75px] text-[#c3caac]">
                  {feature.description}
                </p>
                {feature.command && (
                  <div className="mt-[8px] flex items-start justify-between gap-[12px] rounded-[6px] border border-white/5 bg-[#0e0e0e] py-[10px] pr-[10px] pl-[16px]">
                    <code className="font-mono text-[12px] leading-[18px] break-all text-[#e5e2e1]">
                      <span className="mr-[8px] text-[#b8f600]">$</span>
                      npx {pkg} {feature.command}
                    </code>
                    <CopyButton
                      className="shrink-0"
                      npmCommand={`npx ${pkg} ${feature.command}`}
                      pnpmCommand={`pnpx ${pkg} ${feature.command}`}
                      bunCommand={`bunx ${pkg} ${feature.command}`}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
