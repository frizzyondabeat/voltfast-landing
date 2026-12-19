'use client';

import { useActiveSection } from '@/hooks/use-active-section';
import { motion } from 'framer-motion';
import { cn } from 'lib/utils';
import { usePathname } from 'next/navigation';

interface TocItem {
  name: string;
  href: string;
}

const TOC_BY_PATH: Record<string, TocItem[]> = {
  '/docs': [{ name: 'Introduction', href: '/docs#introduction' }],
  '/docs/quick-start': [
    { name: 'Create a New Project', href: '/docs/quick-start#create-project' },
    { name: 'Initialize Voltfast', href: '/docs/quick-start#initialize' },
    { name: 'Start Dev Server', href: '/docs/quick-start#start-server' },
    { name: 'Next Steps', href: '/docs/quick-start#next-steps' },
  ],
  '/docs/features': [
    { name: 'Every Framework', href: '/docs/features#framework-aware' },
    { name: 'Automatic Tooling', href: '/docs/features#automatic-tooling' },
    { name: 'Format & Lint', href: '/docs/features#format-and-lint' },
    { name: 'Shadcn UI', href: '/docs/features#shadcn-ui' },
    { name: 'TypeScript Aliases', href: '/docs/features#typescript-aliases' },
    {
      name: 'Filename Convention Enforcement',
      href: '/docs/features#fix-filenames',
    },
    {
      name: 'Test Runner Scaffolding',
      href: '/docs/features#test-scaffolding',
    },
    { name: 'Project Health Check', href: '/docs/features#doctor' },
    { name: 'Unused Asset Cleanup', href: '/docs/features#scan-assets' },
    { name: 'Built for CI', href: '/docs/features#ci' },
  ],
  '/docs/cli': [
    { name: 'Commands', href: '/docs/cli#commands' },
    { name: 'CI & Automation', href: '/docs/cli#ci' },
    { name: 'Exit Codes', href: '/docs/cli#exit-codes' },
    { name: 'JSON Reports', href: '/docs/cli#json' },
  ],
  '/docs/supported-stacks': [
    { name: 'Overview', href: '/docs/supported-stacks#supported-stacks' },
    { name: 'Framework Details', href: '/docs/supported-stacks#details' },
    {
      name: 'Unknown Frameworks',
      href: '/docs/supported-stacks#unknown-frameworks',
    },
    { name: 'Known Limitations', href: '/docs/supported-stacks#limitations' },
  ],
  '/docs/mcp': [
    { name: 'Overview', href: '/docs/mcp#overview' },
    { name: 'Installation', href: '/docs/mcp#installation' },
    { name: 'Tools Reference', href: '/docs/mcp#tools' },
    { name: 'Agent Workflow', href: '/docs/mcp#workflow' },
  ],
  '/docs/contributing': [
    { name: 'Contribution Workflow', href: '/docs/contributing#contributing' },
  ],
  // v1.3 docs (frozen copy of the pre-v2 pages)
  '/docs/v1': [{ name: 'Introduction', href: '/docs/v1#introduction' }],
  '/docs/v1/quick-start': [
    {
      name: 'Create a New Project',
      href: '/docs/v1/quick-start#create-project',
    },
    { name: 'Initialize Voltfast', href: '/docs/v1/quick-start#initialize' },
    { name: 'Start Dev Server', href: '/docs/v1/quick-start#start-server' },
  ],
  '/docs/v1/features': [
    { name: 'Automatic Tooling', href: '/docs/v1/features#automatic-tooling' },
    { name: 'Best Practices', href: '/docs/v1/features#best-practices' },
    { name: 'Format & Lint', href: '/docs/v1/features#format-and-lint' },
    {
      name: 'Project Scaffolding',
      href: '/docs/v1/features#project-scaffolding',
    },
    { name: 'Shadcn UI', href: '/docs/v1/features#shadcn-ui' },
    {
      name: 'TypeScript Aliases',
      href: '/docs/v1/features#typescript-aliases',
    },
    {
      name: 'Filename Convention Enforcement',
      href: '/docs/v1/features#fix-filenames',
    },
    {
      name: 'Test Runner Scaffolding',
      href: '/docs/v1/features#test-scaffolding',
    },
  ],
  '/docs/v1/supported-stacks': [
    { name: 'Next.js 14+', href: '/docs/v1/supported-stacks#next-js-14-' },
    { name: 'React (Vite)', href: '/docs/v1/supported-stacks#react-vite-' },
    { name: 'Astro', href: '/docs/v1/supported-stacks#astro' },
    { name: 'SvelteKit', href: '/docs/v1/supported-stacks#sveltekit' },
  ],
  '/docs/v1/mcp': [
    { name: 'Overview', href: '/docs/v1/mcp#overview' },
    { name: 'Installation', href: '/docs/v1/mcp#installation' },
    { name: 'Tools Reference', href: '/docs/v1/mcp#tools' },
    { name: 'Agent Workflow', href: '/docs/v1/mcp#workflow' },
  ],
  '/docs/v1/contributing': [
    {
      name: 'Contribution Workflow',
      href: '/docs/v1/contributing#contributing',
    },
  ],
};

export function DocsToc({ version }: { version: string }) {
  const pathname = usePathname();
  const items = TOC_BY_PATH[pathname] ?? [];
  const { activeId, setActiveId } = useActiveSection(items);

  return (
    <aside className="sticky top-[64px] hidden h-[calc(100vh-64px)] w-[256px] shrink-0 flex-col gap-[24px] self-start overflow-y-auto border-l border-white/5 bg-[#131313] px-[32px] py-[32px] xl:flex">
      <div className="w-full">
        <h4 className="text-[10px] leading-[15px] font-bold tracking-[2px] text-[#4b5563] uppercase">
          On this page
        </h4>
      </div>

      <nav className="flex w-full flex-col gap-[16px] pb-[24px]">
        {items.map((item) => {
          const id = item.href.split('#')[1] || '';
          const active = activeId === id;

          return (
            <a
              key={item.name}
              href={item.href}
              className={cn(
                'relative flex items-center text-[12px] leading-[16px] font-medium transition-colors',
                active
                  ? 'text-[#b8f600]'
                  : 'text-[#6b7280] hover:text-[#e5e2e1]'
              )}
              onClick={() => setActiveId(id)}
            >
              {active && (
                <motion.div
                  layoutId="toc-active-indicator"
                  className="absolute top-0 bottom-0 left-0 w-px bg-[#b8f600]"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <span
                className={cn(
                  'transition-all duration-300',
                  active ? 'pl-[17px]' : 'pl-[16px]'
                )}
              >
                {item.name}
              </span>
            </a>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={() =>
          window.dispatchEvent(new CustomEvent('open-docs-search'))
        }
        className="flex w-full flex-col gap-[8px] rounded-[8px] border border-[rgba(184,246,0,0.1)] bg-[rgba(184,246,0,0.05)] p-[24px] text-left transition-colors hover:border-[rgba(184,246,0,0.25)] hover:bg-[rgba(184,246,0,0.08)]"
        aria-label="Open documentation search"
      >
        <div className="font-mono text-[10px] leading-[15px] text-[#b8f600]">
          PRO TIP
        </div>
        <div className="text-[11px] leading-[16.5px] text-[#9ca3af]">
          Press{' '}
          <kbd className="mx-1 rounded-[2px] border border-white/10 bg-[#2a2a2a] px-[7px] py-[1.5px] font-mono text-white">
            /
          </kbd>{' '}
          to search the documentation instantly.
        </div>
      </button>
    </aside>
  );
}
