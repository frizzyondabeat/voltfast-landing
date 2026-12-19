import { BetaNotice } from 'components/docs/beta-notice';
import { ScrollReveal } from 'components/landing/scroll-reveal';
import { FRAMEWORKS, UNKNOWN_FRAMEWORKS } from 'lib/frameworks';
import { Metadata } from 'next';

const DESCRIPTION =
  'Voltfast CLI sets up Next.js, Vite, React Router, Astro, Nuxt, Vue, SvelteKit, Svelte, Angular, SolidStart and Solid, each the way its official guide does.';

export const metadata: Metadata = {
  title: 'Supported Frameworks — Next.js, Astro, Vue & more',
  description: DESCRIPTION,
  alternates: {
    canonical: '/docs/supported-stacks',
  },
  openGraph: {
    title: 'Supported Frameworks | Voltfast',
    description: DESCRIPTION,
    url: '/docs/supported-stacks',
  },
  twitter: {
    title: 'Supported Frameworks | Voltfast',
    description: DESCRIPTION,
  },
};

const DETAIL_ROWS = [
  ['Detected by', 'detectedBy'],
  ['Tailwind CSS 4', 'tailwind'],
  ['ESLint', 'eslint'],
  ['Test runners', 'tests'],
  ['Never renamed', 'protectedFiles'],
] as const;

function ShadcnBadge({
  supported,
  note,
  compact,
}: {
  supported: boolean;
  note?: string;
  /** In the table, where the column already says shadcn/ui. */
  compact?: boolean;
}) {
  return (
    <span className="flex flex-col gap-[4px]">
      <span
        className={`w-fit rounded-[2px] px-[8px] py-[3px] font-mono text-[10px] whitespace-nowrap uppercase ${
          supported
            ? 'bg-[rgba(184,246,0,0.1)] text-[#b8f600]'
            : 'bg-white/5 text-[#9ca3af]'
        }`}
      >
        {compact
          ? supported
            ? 'Yes'
            : 'No'
          : supported
            ? 'shadcn/ui'
            : 'No shadcn/ui'}
      </span>
      {note && <span className="text-[12px] text-[#9ca3af]">{note}</span>}
    </span>
  );
}

function SectionHeading({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <h2
      id={id}
      className="scroll-mt-[128px] font-['Space_Grotesk'] text-[24px] leading-[36px] font-bold text-[#e5e2e1] md:scroll-mt-[96px] md:text-[30px]"
    >
      {children}
    </h2>
  );
}

export default function SupportedStacksPage() {
  return (
    <div className="flex w-full flex-col items-start gap-[96px]">
      <ScrollReveal>
        <section
          className="flex w-full flex-col items-start gap-[40px]"
          id="supported-stacks"
        >
          <h1 className="font-['Space_Grotesk'] text-[48px] leading-[1.1] font-bold tracking-[-3px] text-white md:text-[60px] md:leading-[60px]">
            Supported <span className="text-[#b8f600]">Stacks</span>
          </h1>

          <p className="max-w-[672px] text-[18px] leading-[1.6] text-[#c3caac] md:text-[20px]">
            Voltfast detects your framework and adapts every command to it: the
            packages it installs, how Tailwind CSS is wired in, the lint rules,
            the test setup, and the files it must never rename.
          </p>

          <BetaNotice>
            Support for frameworks beyond Next.js and Vite is in the v2 beta.
            The plain command still installs the stable v1, which only knows
            Next.js and Vite, so add{' '}
            <code className="font-mono text-white">@beta</code> to try it:
          </BetaNotice>

          <div className="w-full overflow-x-auto rounded-[8px] border border-white/5">
            <table className="w-full min-w-[720px] text-left">
              <thead className="border-b border-white/5 bg-[#2a2a2a]">
                <tr>
                  {[
                    'Framework',
                    'Tailwind CSS 4',
                    'Test runners',
                    'shadcn/ui',
                  ].map((heading) => (
                    <th
                      key={heading}
                      scope="col"
                      className="px-[20px] py-[14px] text-[12px] font-bold tracking-[1.2px] text-[#9ca3af] uppercase"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 bg-[rgba(28,27,27,0.3)]">
                {FRAMEWORKS.map((fw) => (
                  <tr key={fw.slug} className="align-top">
                    <th
                      scope="row"
                      className="px-[20px] py-[14px] text-[15px] font-bold whitespace-nowrap text-[#e5e2e1]"
                    >
                      <a href={`#${fw.slug}`} className="hover:text-[#b8f600]">
                        {fw.name}
                      </a>
                    </th>
                    <td className="px-[20px] py-[14px] text-[13px] leading-[20px] text-[#c3caac]">
                      {fw.tailwind}
                    </td>
                    <td className="px-[20px] py-[14px] text-[13px] leading-[20px] text-[#c3caac]">
                      {fw.tests}
                    </td>
                    <td className="px-[20px] py-[14px]">
                      <ShadcnBadge {...fw.shadcn} compact />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="max-w-[672px] text-[14px] leading-[22px] text-[#9ca3af]">
            shadcn/ui is only offered where an official port exists. Remix v2
            projects are handled as React Router, Remix’s successor. When
            several frameworks match, the most specific wins: Nuxt beats Vue,
            SvelteKit beats Svelte.
          </p>
        </section>
      </ScrollReveal>

      <section
        className="flex w-full flex-col gap-[32px]"
        aria-labelledby="details"
      >
        <SectionHeading id="details">Framework details</SectionHeading>
        <div className="grid w-full grid-cols-1 gap-[24px] lg:grid-cols-2">
          {FRAMEWORKS.map((fw) => (
            <article
              key={fw.slug}
              id={fw.slug}
              className="flex scroll-mt-[128px] flex-col gap-[16px] rounded-[16px] border border-white/5 bg-[#1c1b1b] p-[28px] md:scroll-mt-[96px]"
            >
              <div className="flex items-start justify-between gap-[12px]">
                <h3 className="text-[18px] leading-[28px] font-bold text-[#e5e2e1]">
                  {fw.name}
                </h3>
                <ShadcnBadge supported={fw.shadcn.supported} />
              </div>
              <dl className="flex flex-col gap-[12px]">
                {DETAIL_ROWS.map(([label, key]) => (
                  <div key={key} className="flex flex-col gap-[2px]">
                    <dt className="text-[11px] font-bold tracking-[1px] text-[#9ca3af] uppercase">
                      {label}
                    </dt>
                    <dd className="text-[14px] leading-[22px] text-[#c3caac]">
                      {fw[key]}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section
        className="flex w-full flex-col gap-[24px]"
        aria-labelledby="unknown-frameworks"
      >
        <SectionHeading id="unknown-frameworks">
          Frameworks Voltfast does not know
        </SectionHeading>
        <p className="max-w-[672px] text-[16px] leading-[26px] text-[#c3caac]">
          A project on another framework gets the setup that is true of every
          project, never another framework’s rules.
        </p>
        <div className="grid w-full grid-cols-1 gap-[24px] lg:grid-cols-2">
          {UNKNOWN_FRAMEWORKS.map((item) => (
            <article
              key={item.slug}
              id={item.slug}
              className="flex scroll-mt-[128px] flex-col gap-[12px] rounded-[16px] border border-white/5 bg-[#1c1b1b] p-[28px] md:scroll-mt-[96px]"
            >
              <h3 className="text-[18px] leading-[28px] font-bold text-[#e5e2e1]">
                {item.name}
              </h3>
              <p className="font-mono text-[12px] text-[#b8f600]">
                {item.examples}
              </p>
              <p className="text-[14px] leading-[22px] text-[#c3caac]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="flex w-full flex-col gap-[24px]"
        aria-labelledby="limitations"
      >
        <SectionHeading id="limitations">Known limitations</SectionHeading>
        <ul className="flex max-w-[720px] list-disc flex-col gap-[16px] pl-[20px] text-[15px] leading-[24px] text-[#c3caac] marker:text-[#b8f600]">
          <li>
            <strong className="text-[#e5e2e1]">TypeScript 7.</strong>{' '}
            typescript-eslint does not support it yet, and recent Vite templates
            ship with it. ESLint setup stops before installing anything and says
            why: keep your current linter, or pin{' '}
            <code className="font-mono text-white">typescript</code> to{' '}
            <code className="font-mono text-white">~6</code>.
          </li>
          <li>
            <strong className="text-[#e5e2e1]">
              pnpm 11+ build approvals.
            </strong>{' '}
            pnpm refuses installs until dependency build scripts are approved
            (common for <code className="font-mono text-white">esbuild</code> in
            fresh Nuxt and Solid projects). Run{' '}
            <code className="font-mono text-white">pnpm approve-builds</code>{' '}
            first.
          </li>
          <li>
            <strong className="text-[#e5e2e1]">Existing ESLint configs</strong>{' '}
            in a shape Voltfast cannot edit safely are kept; setup prints the
            filename rule to add by hand.
          </li>
        </ul>
      </section>
    </div>
  );
}
