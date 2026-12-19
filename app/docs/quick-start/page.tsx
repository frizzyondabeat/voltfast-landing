import { BetaNotice } from 'components/docs/beta-notice';
import { ScrollReveal } from 'components/landing/scroll-reveal';
import { CopyButton } from 'components/ui/copy-button';
import { getV2Release } from 'lib/utils';
import { Metadata } from 'next';
import Link from 'next/link';

const DESCRIPTION =
  '3 steps: start from your framework’s starter, run VoltFast CLI to configure Tailwind CSS, ESLint, Prettier and git hooks, then start your dev server.';

export const metadata: Metadata = {
  title: 'Quick Start — Set Up Your Project in Seconds',
  description: DESCRIPTION,
  alternates: {
    canonical: '/docs/quick-start',
  },
  openGraph: {
    title: 'Quick Start — Set Up Your Project in Seconds | VoltFast',
    description: DESCRIPTION,
    url: '/docs/quick-start',
  },
  twitter: {
    title: 'Quick Start — Set Up Your Project in Seconds | VoltFast',
    description: DESCRIPTION,
  },
};

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://voltfast.dev';

const howToJsonLd = (pkg: string) => ({
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to set up a frontend project with VoltFast CLI',
  description:
    'Configure Tailwind CSS, ESLint, Prettier and git hooks in a Next.js, Vite, Astro, Nuxt, SvelteKit, Angular or Solid project with VoltFast CLI in three steps, then add tests with one more command.',
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Create a new project',
      text: 'Create a project with your framework’s official starter (create-next-app, create-vite, create-astro, sv create, ng new, ...), or use an existing project.',
      url: `${APP_URL}/docs/quick-start#create-project`,
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Initialize VoltFast',
      text: `Run "npx ${pkg} setup" inside your project. VoltFast detects your framework and configures Tailwind CSS, ESLint, Prettier, Husky and Commitlint the way the framework’s guides do.`,
      url: `${APP_URL}/docs/quick-start#initialize`,
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Start the development server',
      text: 'Run "npm run dev". Your environment is fully configured and ready to ship features.',
      url: `${APP_URL}/docs/quick-start#start-server`,
    },
  ],
});

const NEXT_STEPS = [
  {
    title: 'Add tests',
    href: '/docs/cli#test',
    description:
      'Vitest, Jest or Cypress, set up the way your framework recommends.',
  },
  {
    title: 'Run it in CI',
    href: '/docs/cli#ci',
    description:
      'Check filenames, unused assets and project health on every pull request.',
  },
  {
    title: 'Check your framework',
    href: '/docs/supported-stacks',
    description:
      'What VoltFast sets up for each of the 11 supported frameworks.',
  },
];

export default async function QuickStartPage() {
  const { pkg } = await getV2Release();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd(pkg)) }}
      />
      <div className="flex w-full flex-col items-start gap-[96px]">
        <ScrollReveal>
          <section
            className="flex w-full flex-col items-start gap-[32px]"
            id="quick-start"
          >
            <h1 className="font-['Space_Grotesk'] text-[48px] leading-[1.1] font-bold tracking-[-3px] text-white md:text-[60px] md:leading-[60px]">
              Quick <span className="text-[#b8f600]">Start</span>
            </h1>

            <BetaNotice>
              Using Astro, Vue, Nuxt, Svelte, SvelteKit, Angular, React Router
              or Solid? Their support is in the v2 beta, so the commands on this
              page use <code className="font-mono text-white">@beta</code>.
            </BetaNotice>

            <div className="flex w-full flex-col items-start gap-[48px]">
              {/* Step 1 */}
              <div
                className="flex w-full flex-col items-start gap-[24px] md:flex-row"
                id="create-project"
              >
                <div className="flex flex-row items-center gap-[16px] self-stretch md:flex-col md:gap-0">
                  <div className="flex size-[32px] shrink-0 items-center justify-center rounded-[12px] border border-white/10 bg-[#2a2a2a]">
                    <span className="font-mono text-[12px] leading-[16px] text-[#b8f600]">
                      01
                    </span>
                  </div>
                  <div className="my-[8px] h-px flex-1 bg-white/5 md:h-auto md:min-h-[100px] md:w-px" />
                </div>
                <div className="flex w-full flex-col items-start gap-[12px] pb-[32px]">
                  <h2 className="text-[20px] leading-[28px] font-bold text-[#e5e2e1]">
                    Create a New Project
                  </h2>
                  <p className="max-w-[600px] text-[16px] leading-[24px] text-[#c3caac]">
                    Start from your framework’s official starter, or skip this
                    step and run VoltFast in an existing project.
                  </p>
                  <div className="mt-4 w-full overflow-hidden rounded-[8px] border border-white/5 bg-[#0e0e0e]">
                    <div className="flex items-center gap-[8px] border-b border-white/5 px-[24px] py-[16px]">
                      <div className="size-[12px] rounded-full bg-red-500/20" />
                      <div className="size-[12px] rounded-full bg-yellow-500/20" />
                      <div className="size-[12px] rounded-full bg-green-500/20" />
                    </div>
                    <div className="flex flex-col gap-[8px] p-[24px] font-mono text-[14px]">
                      <div className="flex items-center gap-[8px]">
                        <span className="text-[#b8f600]">❯</span>
                        <span className="text-[#e5e2e1]">
                          npx create-next-app@latest my-fast-app
                        </span>
                      </div>
                      <div className="mt-2 text-[#9ca3af]">
                        # Or any supported framework
                      </div>
                      <div className="flex items-center gap-[8px]">
                        <span className="text-[#b8f600]">❯</span>
                        <span className="text-[#e5e2e1]">
                          npx sv create my-fast-app
                        </span>
                      </div>
                      <div className="flex items-center gap-[8px]">
                        <span className="text-[#b8f600]">❯</span>
                        <span className="text-[#e5e2e1]">
                          npx @angular/cli new my-fast-app
                        </span>
                      </div>
                    </div>
                    <div className="h-[4px] w-full bg-gradient-to-r from-[#b8f600] to-transparent" />
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div
                className="flex w-full flex-col items-start gap-[24px] md:flex-row"
                id="initialize"
              >
                <div className="flex flex-row items-center gap-[16px] self-stretch md:flex-col md:gap-0">
                  <div className="flex size-[32px] shrink-0 items-center justify-center rounded-[12px] border border-white/10 bg-[#2a2a2a]">
                    <span className="font-mono text-[12px] leading-[16px] text-[#b8f600]">
                      02
                    </span>
                  </div>
                  <div className="my-[8px] h-px flex-1 bg-white/5 md:h-auto md:min-h-[100px] md:w-px" />
                </div>
                <div className="flex w-full flex-col items-start gap-[12px] pb-[32px]">
                  <h2 className="text-[20px] leading-[28px] font-bold text-[#e5e2e1]">
                    Initialize VoltFast
                  </h2>
                  <p className="max-w-[600px] text-[16px] leading-[24px] text-[#c3caac]">
                    Run setup inside your project. VoltFast detects the
                    framework, asks which tools you want, and configures them
                    the way that framework’s guides do. Add{' '}
                    <code className="font-mono text-white">--yes</code> to skip
                    the prompts.
                  </p>
                  <div className="mt-4 w-full overflow-hidden rounded-[8px] border border-white/5 bg-[#0e0e0e]">
                    <div className="flex items-center gap-[8px] border-b border-white/5 px-[24px] py-[16px]">
                      <div className="size-[12px] rounded-full bg-red-500/20" />
                      <div className="size-[12px] rounded-full bg-yellow-500/20" />
                      <div className="size-[12px] rounded-full bg-green-500/20" />
                    </div>
                    <div className="flex flex-col gap-[8px] p-[24px] font-mono text-[14px]">
                      <div className="flex items-center gap-[8px]">
                        <span className="text-[#b8f600]">❯</span>
                        <span className="text-[#e5e2e1]">cd my-fast-app</span>
                      </div>
                      <div className="mt-2 flex items-center gap-[8px]">
                        <span className="text-[#b8f600]">❯</span>
                        <span className="text-[#e5e2e1]">pnpx {pkg} setup</span>
                      </div>
                      <div className="mt-4 text-[#9cf0ff]">
                        ✔ Installed dependencies successfully
                      </div>
                      <div className="text-[#9cf0ff]">✔ Added Tailwind CSS</div>
                      <div className="text-[#9cf0ff]">✔ Added Prettier</div>
                      <div className="text-[#9cf0ff]">✔ Added ESLint</div>
                      <div className="text-[#9cf0ff]">✔ Added Husky</div>
                      <div className="mt-2 text-[#b8f600]">
                        ✨ Setup complete!
                      </div>
                    </div>
                    <div className="h-[4px] w-full bg-[#b8f600]" />
                  </div>
                  <div className="mt-2 flex items-center gap-[12px]">
                    <p className="text-[14px] leading-[20px] text-[#c3caac]">
                      Copy for npm, pnpm or Bun:
                    </p>
                    <div className="rounded-[6px] bg-[#0e0e0e] px-[16px] py-[8px]">
                      <CopyButton
                        npmCommand={`npx ${pkg} setup`}
                        pnpmCommand={`pnpx ${pkg} setup`}
                        bunCommand={`bunx ${pkg} setup`}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div
                className="flex w-full flex-col items-start gap-[24px] md:flex-row"
                id="start-server"
              >
                <div className="flex flex-row items-center gap-[16px] self-stretch md:flex-col md:gap-0">
                  <div className="flex size-[32px] shrink-0 items-center justify-center rounded-[12px] border border-white/10 bg-[#2a2a2a]">
                    <span className="font-mono text-[12px] leading-[16px] text-[#b8f600]">
                      03
                    </span>
                  </div>
                  <div className="my-[8px] h-px flex-1 bg-transparent md:h-auto md:min-h-[100px] md:w-px" />
                </div>
                <div className="flex w-full flex-col items-start gap-[12px] pb-[32px]">
                  <h2 className="text-[20px] leading-[28px] font-bold text-[#e5e2e1]">
                    Start Development Server
                  </h2>
                  <p className="max-w-[600px] text-[16px] leading-[24px] text-[#c3caac]">
                    Start your dev server as usual: everything is configured.
                    Run <code className="font-mono text-white">doctor</code> any
                    time to check the setup.
                  </p>
                  <div className="mt-4 w-full overflow-hidden rounded-[8px] border border-white/5 bg-[#0e0e0e]">
                    <div className="flex items-center gap-[8px] border-b border-white/5 px-[24px] py-[16px]">
                      <div className="size-[12px] rounded-full bg-red-500/20" />
                      <div className="size-[12px] rounded-full bg-yellow-500/20" />
                      <div className="size-[12px] rounded-full bg-green-500/20" />
                    </div>
                    <div className="flex flex-col gap-[8px] p-[24px] font-mono text-[14px]">
                      <div className="flex items-center gap-[8px]">
                        <span className="text-[#b8f600]">❯</span>
                        <span className="text-[#e5e2e1]">npm run dev</span>
                      </div>
                      <div className="mt-2 text-[#9cf0ff]">
                        ▲ Next.js 16 (Turbopack)
                      </div>
                      <div className="text-[#9ca3af]">
                        - Local: http://localhost:3000
                      </div>
                      <div className="mt-2 text-[#b8f600]">
                        ✓ Ready in 142ms
                      </div>
                    </div>
                    <div className="h-[4px] w-full bg-gradient-to-r from-transparent to-[#b8f600]" />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        <section
          className="flex w-full flex-col gap-[24px]"
          aria-labelledby="next-steps"
        >
          <h2
            id="next-steps"
            className="scroll-mt-[128px] font-['Space_Grotesk'] text-[24px] leading-[36px] font-bold text-[#e5e2e1] md:scroll-mt-[96px] md:text-[30px]"
          >
            Next steps
          </h2>
          <div className="grid w-full grid-cols-1 gap-[16px] md:grid-cols-3">
            {NEXT_STEPS.map((step) => (
              <Link
                key={step.href}
                href={step.href}
                className="flex flex-col gap-[8px] rounded-[12px] border border-white/5 bg-[#1c1b1b] p-[20px] transition-colors hover:border-[rgba(184,246,0,0.4)]"
              >
                <span className="text-[16px] font-bold text-[#e5e2e1]">
                  {step.title} →
                </span>
                <span className="text-[14px] leading-[22px] text-[#9ca3af]">
                  {step.description}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
