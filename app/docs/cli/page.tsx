import { BetaNotice } from 'components/docs/beta-notice';
import { CodeBlock } from 'components/docs/code-block';
import { CommandBox } from 'components/docs/command-box';
import { ScrollReveal } from 'components/landing/scroll-reveal';
import { getV2Release } from 'lib/utils';
import { Metadata } from 'next';

const DESCRIPTION =
  'Voltfast CLI reference: setup, test, fix-filenames, scan-assets and doctor, plus --yes, --check and --json for CI, exit codes and the JSON report.';

export const metadata: Metadata = {
  title: 'CLI Reference — Commands, CI Mode & Exit Codes',
  description: DESCRIPTION,
  alternates: {
    canonical: '/docs/cli',
  },
  openGraph: {
    title: 'CLI Reference | Voltfast',
    description: DESCRIPTION,
    url: '/docs/cli',
  },
  twitter: {
    title: 'CLI Reference | Voltfast',
    description: DESCRIPTION,
  },
};

type Command = {
  id: string;
  name: string;
  summary: string;
  example: string;
  flags: [flag: string, description: string][];
};

const COMMANDS: Command[] = [
  {
    id: 'setup',
    name: 'setup',
    summary:
      'Installs and configures Tailwind CSS, ESLint, Prettier, Husky, Commitlint and (where officially supported) shadcn/ui, the way your framework’s guide does it. The pre-commit hook lints (and optionally formats) only the files you commit, through lint-staged. Running the same setup again changes nothing; choosing more tools later adds only those. It stops before installing anything (exit 2) when finishing would break the project: no valid package.json, a legacy .eslintrc, or Tailwind 3.',
    example: 'setup',
    flags: [
      [
        '--tools <list>',
        'tailwind, eslint, prettier, husky, commitlint, shadcn. Skips the prompt.',
      ],
      [
        '--convention <name>',
        'Filename convention ESLint enforces: kebab-case, PascalCase, camelCase, snake_case.',
      ],
      [
        '--yes',
        'No prompts. Defaults to every tool except shadcn/ui, which runs its own interactive installer.',
      ],
      [
        '--dry-run',
        'Show what would be installed and written, change nothing.',
      ],
      [
        '--check / --json',
        'Report what setup would change; exit 1 if anything is missing.',
      ],
    ],
  },
  {
    id: 'test',
    name: 'test',
    summary:
      'Adds a test runner your framework supports: config, an example test and package.json scripts, following the framework’s official testing guide.',
    example: 'test --runner vitest',
    flags: [
      [
        '--runner <name>',
        'vitest, jest or cypress. Checked against what the framework supports.',
      ],
      [
        '--yes',
        'No prompts; uses --runner, or the framework’s recommended runner.',
      ],
      ['--dry-run', 'Preview the files, write nothing.'],
      ['--check / --json', 'Exit 1 if no test runner is configured.'],
    ],
  },
  {
    id: 'fix-filenames',
    name: 'fix-filenames',
    summary:
      'Renames source files to one convention and rewrites every reference to them in its original style: imports (including alias imports and .js imports of .ts files), test mocks, ?raw imports, imports inside .vue, .svelte and .astro files, and paths in index.html, package.json and tsconfig.json. Renames that would make an import ambiguous are skipped, and case-only renames are recorded in git. Files your framework needs by name, like Next.js page.tsx or SvelteKit +page.svelte, are never renamed.',
    example: 'fix-filenames --convention kebab-case',
    flags: [
      [
        '--convention <name>',
        'kebab-case, PascalCase, camelCase or snake_case.',
      ],
      [
        '--include <exts>',
        'Extensions to scan. Defaults to ts, tsx, js, jsx, css, scss plus your framework’s component files.',
      ],
      ['--dry-run', 'Preview renames and import rewrites.'],
      [
        '--check / --json',
        'List files that break the convention; exit 1 if any do.',
      ],
    ],
  },
  {
    id: 'scan-assets',
    name: 'scan-assets',
    summary:
      'Finds images, fonts and other files in public/, static/ or assets/ that no source file references, and can delete them. Names match whole, URL-encoded references count, and anything a template string like `/${name}.png` could load is kept for review, never deleted. favicon.ico and apple-touch-icon files are always kept.',
    example: 'scan-assets --dry-run',
    flags: [
      [
        '--fix',
        'Delete unused assets after confirming. Each file is checked again just before deletion.',
      ],
      [
        '--dir / --include / --exclude',
        'Choose folders and extensions; excludes add to the defaults.',
      ],
      ['--check / --json', 'Exit 1 if any asset is unused.'],
    ],
  },
  {
    id: 'doctor',
    name: 'doctor',
    summary:
      'A read-only health report: framework, package manager and lockfiles, TypeScript, ESLint, Prettier, Tailwind, test runner, Husky hooks, dependencies, filename convention and unused assets. Never writes or prompts.',
    example: 'doctor',
    flags: [
      [
        '--convention <name>',
        'Convention to check. Read from eslint.config when omitted.',
      ],
      ['--json', 'Print the report as JSON.'],
    ],
  },
];

const EXIT_CODES: [string, string][] = [
  ['0', 'Success. In --check mode: no issues found.'],
  ['1', 'Issues found (only --check, --json and doctor return this).'],
  [
    '2',
    'Invalid usage (unknown flag, bad value, missing directory) or a failure.',
  ],
];

const ciExample = (pkg: string) => `# .github/workflows/quality.yml (excerpt)
- run: npx ${pkg} doctor
- run: npx ${pkg} fix-filenames --check --convention kebab-case
- run: npx ${pkg} scan-assets --check`;

const JSON_EXAMPLE = `{
  "schemaVersion": 1,
  "command": "scan-assets",
  "projectDir": "/abs/path/to/project",
  "ok": false,
  "exitCode": 1,
  "issues": [
    {
      "code": "ASSET_UNUSED",
      "severity": "warn",
      "message": "Not referenced anywhere in source",
      "file": "public/old-banner.png"
    }
  ],
  "passed": [],
  "summary": { "errors": 0, "warnings": 1, "info": 0, "passed": 0 }
}`;

function SectionHeading({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex w-full items-center gap-[16px]">
      <h2
        id={id}
        className="scroll-mt-[128px] font-['Space_Grotesk'] text-[24px] leading-[36px] font-bold text-[#e5e2e1] md:scroll-mt-[96px] md:text-[30px]"
      >
        {children}
      </h2>
      <div className="h-px flex-1 bg-white/5" />
    </div>
  );
}

const inlineCode = 'font-mono text-[0.9em] text-white';

export default async function CliPage() {
  const { pkg } = await getV2Release();
  return (
    <div className="flex w-full flex-col items-start gap-[96px]">
      <ScrollReveal>
        <section
          className="flex w-full flex-col items-start gap-[32px]"
          id="cli"
        >
          <h1 className="font-['Space_Grotesk'] text-[48px] leading-[1.1] font-bold tracking-[-3px] text-white md:text-[60px] md:leading-[60px]">
            CLI <span className="text-[#b8f600]">Reference</span>
          </h1>
          <p className="max-w-[672px] text-[18px] leading-[1.6] text-[#c3caac] md:text-[20px]">
            Five commands, each usable interactively or unattended in CI. Every
            command takes an optional project directory and defaults to the
            current one.
          </p>
          <BetaNotice>
            <code className={inlineCode}>doctor</code>,{' '}
            <code className={inlineCode}>scan-assets</code>, CI mode and the
            JSON reports are new in the v2 beta, so the commands below use{' '}
            <code className={inlineCode}>@beta</code>. Without it, npx installs
            the stable v1.
          </BetaNotice>
        </section>
      </ScrollReveal>

      <section
        className="flex w-full flex-col gap-[40px]"
        aria-labelledby="commands"
      >
        <SectionHeading id="commands">Commands</SectionHeading>
        {COMMANDS.map((command) => (
          <article
            key={command.id}
            id={command.id}
            className="flex w-full scroll-mt-[128px] flex-col gap-[16px] rounded-[16px] border border-white/5 bg-[#1c1b1b] p-[24px] md:scroll-mt-[96px] md:p-[32px]"
          >
            <h3 className="font-mono text-[20px] font-bold text-[#b8f600]">
              {command.name}
            </h3>
            <p className="max-w-[720px] text-[15px] leading-[24px] text-[#c3caac]">
              {command.summary}
            </p>
            <CommandBox args={command.example} />
            <dl className="grid w-full grid-cols-1 gap-x-[24px] gap-y-[10px] md:grid-cols-[220px_1fr]">
              {command.flags.map(([flag, description]) => (
                <div key={flag} className="contents">
                  <dt className="font-mono text-[13px] text-[#e5e2e1]">
                    {flag}
                  </dt>
                  <dd className="mb-[6px] text-[14px] leading-[22px] text-[#9ca3af] md:mb-0">
                    {description}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </section>

      <section className="flex w-full flex-col gap-[24px]" aria-labelledby="ci">
        <SectionHeading id="ci">CI & automation</SectionHeading>
        <ul className="flex max-w-[760px] list-disc flex-col gap-[12px] pl-[20px] text-[15px] leading-[24px] text-[#c3caac] marker:text-[#b8f600]">
          <li>
            <code className={inlineCode}>--yes</code> never prompts: missing
            values use documented defaults.
          </li>
          <li>
            Without <code className={inlineCode}>--yes</code>, a prompt that
            cannot be shown (no terminal) stops with exit code 2 and names the
            missing input, instead of hanging your pipeline.
          </li>
          <li>
            <code className={inlineCode}>--check</code> is read-only: it never
            writes, installs, renames or deletes.
          </li>
          <li>
            Flags are validated before anything changes. Unknown or duplicate
            values fail with exit code 2 and list the valid ones.
          </li>
        </ul>
        <CodeBlock label="GitHub Actions">{ciExample(pkg)}</CodeBlock>
      </section>

      <section
        className="flex w-full flex-col gap-[24px]"
        aria-labelledby="exit-codes"
      >
        <SectionHeading id="exit-codes">Exit codes</SectionHeading>
        <div className="w-full overflow-x-auto rounded-[8px] border border-white/5">
          <table className="w-full text-left">
            <thead className="border-b border-white/5 bg-[#2a2a2a]">
              <tr>
                <th
                  scope="col"
                  className="w-[96px] px-[20px] py-[14px] text-[12px] font-bold tracking-[1.2px] text-[#9ca3af] uppercase"
                >
                  Code
                </th>
                <th
                  scope="col"
                  className="px-[20px] py-[14px] text-[12px] font-bold tracking-[1.2px] text-[#9ca3af] uppercase"
                >
                  Meaning
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 bg-[rgba(28,27,27,0.3)]">
              {EXIT_CODES.map(([code, meaning]) => (
                <tr key={code}>
                  <td className="px-[20px] py-[14px] font-mono text-[15px] text-[#b8f600]">
                    {code}
                  </td>
                  <td className="px-[20px] py-[14px] text-[14px] text-[#c3caac]">
                    {meaning}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section
        className="flex w-full flex-col gap-[24px]"
        aria-labelledby="json"
      >
        <SectionHeading id="json">JSON reports</SectionHeading>
        <p className="max-w-[720px] text-[15px] leading-[24px] text-[#c3caac]">
          <code className={inlineCode}>--json</code> prints only the JSON report
          on stdout; logs go to stderr, so{' '}
          <code className={inlineCode}>
            volt-fast doctor --json &gt; report.json
          </code>{' '}
          is safe. Each finding is{' '}
          <code className={inlineCode}>
            {'{ code, severity, message, file?, fix? }'}
          </code>{' '}
          with a stable code, and{' '}
          <code className={inlineCode}>schemaVersion</code> only changes on a
          breaking change.
        </p>
        <CodeBlock label="scan-assets --json">{JSON_EXAMPLE}</CodeBlock>
      </section>
    </div>
  );
}
