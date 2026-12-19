export interface SearchEntry {
  id: string;
  page: string;
  section?: string;
  keywords: string;
  href: string;
}

export const SEARCH_INDEX: SearchEntry[] = [
  // Introduction
  {
    id: 'intro',
    page: 'Introduction',
    section: 'Overview',
    keywords:
      'voltfast cli zero config scaffold open source npm install setup introduction what is',
    href: '/docs',
  },
  {
    id: 'intro-install',
    page: 'Introduction',
    section: 'Installation',
    keywords:
      'npx pnpx bunx install @frizzyondabeat/volt-fast setup command run',
    href: '/docs#introduction',
  },

  // Quick Start
  {
    id: 'qs-create',
    page: 'Quick Start',
    section: 'Create a New Project',
    keywords:
      'create project starter create-next-app create-vite create-astro sv create ng new existing project',
    href: '/docs/quick-start#create-project',
  },
  {
    id: 'qs-init',
    page: 'Quick Start',
    section: 'Initialize Voltfast',
    keywords:
      'initialize voltfast setup run tailwind eslint prettier typescript configure detect framework',
    href: '/docs/quick-start#initialize',
  },
  {
    id: 'qs-server',
    page: 'Quick Start',
    section: 'Start Development Server',
    keywords: 'npm run dev start development server ready doctor',
    href: '/docs/quick-start#start-server',
  },

  // Features
  {
    id: 'feat-frameworks',
    page: 'Features',
    section: 'Every Framework, Its Own Way',
    keywords:
      'framework detection next.js vite astro nuxt vue sveltekit svelte angular react router remix solid solidstart qwik lit preact official guide',
    href: '/docs/features#framework-aware',
  },
  {
    id: 'feat-tooling',
    page: 'Features',
    section: 'Automatic Tooling',
    keywords:
      'tailwind css 4 eslint 9 flat config prettier husky commitlint git hooks install configure automatic setup',
    href: '/docs/features#automatic-tooling',
  },
  {
    id: 'feat-lint',
    page: 'Features',
    section: 'Format & Lint',
    keywords:
      'eslint typescript-eslint eslint-plugin-react vue svelte astro angular solid prettier import sort prettier-plugin-tailwindcss',
    href: '/docs/features#format-and-lint',
  },
  {
    id: 'feat-shadcn',
    page: 'Features',
    section: 'Shadcn UI Integration',
    keywords:
      'shadcn ui radix components.json init official next.js vite react router astro',
    href: '/docs/features#shadcn-ui',
  },
  {
    id: 'feat-aliases',
    page: 'Features',
    section: 'TypeScript Path Aliases',
    keywords: 'tsconfig paths alias @/components import shortcut typescript',
    href: '/docs/features#typescript-aliases',
  },
  {
    id: 'feat-fix-filenames',
    page: 'Features',
    section: 'Filename Convention Enforcement',
    keywords:
      'fix-filenames rename kebab-case camelcase pascalcase snake_case imports alias rewrite convention',
    href: '/docs/features#fix-filenames',
  },
  {
    id: 'feat-tests',
    page: 'Features',
    section: 'Test Runner Scaffolding',
    keywords:
      'test vitest jest cypress testing library ng test karma scaffold runner',
    href: '/docs/features#test-scaffolding',
  },
  {
    id: 'feat-doctor',
    page: 'Features',
    section: 'Project Health Check',
    keywords:
      'doctor health check diagnose missing inconsistent lockfile husky hooks report',
    href: '/docs/features#doctor',
  },
  {
    id: 'feat-assets',
    page: 'Features',
    section: 'Unused Asset Cleanup',
    keywords:
      'scan-assets unused images fonts public static delete cleanup favicon',
    href: '/docs/features#scan-assets',
  },
  {
    id: 'feat-ci',
    page: 'Features',
    section: 'Built for CI',
    keywords:
      'ci github actions --yes --check --json exit codes non-interactive pipeline',
    href: '/docs/features#ci',
  },

  // CLI Reference
  {
    id: 'cli-commands',
    page: 'CLI Reference',
    section: 'Commands',
    keywords:
      'cli reference commands setup test fix-filenames scan-assets doctor flags options',
    href: '/docs/cli#commands',
  },
  {
    id: 'cli-ci',
    page: 'CLI Reference',
    section: 'CI & Automation',
    keywords:
      'ci github actions --yes --check non-interactive pipeline automation',
    href: '/docs/cli#ci',
  },
  {
    id: 'cli-exit',
    page: 'CLI Reference',
    section: 'Exit Codes',
    keywords: 'exit codes 0 1 2 issues usage error failure',
    href: '/docs/cli#exit-codes',
  },
  {
    id: 'cli-json',
    page: 'CLI Reference',
    section: 'JSON Reports',
    keywords:
      '--json report schema stdout machine readable findings code severity',
    href: '/docs/cli#json',
  },

  // Supported Stacks
  {
    id: 'stacks-overview',
    page: 'Supported Stacks',
    section: 'Overview',
    keywords:
      'supported frameworks stacks matrix next.js vite react router remix astro nuxt vue sveltekit svelte angular solidstart solid',
    href: '/docs/supported-stacks#supported-stacks',
  },
  {
    id: 'stacks-details',
    page: 'Supported Stacks',
    section: 'Framework Details',
    keywords:
      'tailwind eslint test runners protected files detected next.js astro nuxt vue sveltekit angular solid react router',
    href: '/docs/supported-stacks#details',
  },
  {
    id: 'stacks-unknown',
    page: 'Supported Stacks',
    section: 'Unknown Frameworks',
    keywords:
      'unknown framework qwik lit preact vanilla express ember webpack generic vite no react',
    href: '/docs/supported-stacks#unknown-frameworks',
  },
  {
    id: 'stacks-limits',
    page: 'Supported Stacks',
    section: 'Known Limitations',
    keywords:
      'typescript 7 pnpm approve-builds esbuild limitation existing eslint config',
    href: '/docs/supported-stacks#limitations',
  },

  // MCP Server
  {
    id: 'mcp-overview',
    page: 'MCP Server',
    section: 'Overview',
    keywords:
      'mcp model context protocol ai agent tool scaffold advisory detect plan setup automation claude trae cursor windsurf vscode',
    href: '/docs/mcp#overview',
  },
  {
    id: 'mcp-install-cc',
    page: 'MCP Server',
    section: 'Installation — Claude Code',
    keywords:
      'claude code cli mcp add scope user npx package volt-fast-mcp install register terminal',
    href: '/docs/mcp#installation',
  },
  {
    id: 'mcp-install-desktop',
    page: 'MCP Server',
    section: 'Installation — Claude Desktop',
    keywords:
      'claude desktop config json mcpServers npx package frizzyondabeat volt-fast install register',
    href: '/docs/mcp#installation',
  },
  {
    id: 'mcp-install-trae',
    page: 'MCP Server',
    section: 'Installation — Trae',
    keywords:
      'trae ide bytedance mcp server settings extensions mcpServers json config install register ai editor',
    href: '/docs/mcp#installation',
  },
  {
    id: 'mcp-install-cursor',
    page: 'MCP Server',
    section: 'Installation — Cursor',
    keywords:
      'cursor ide mcp json mcpServers .cursor/mcp.json global project config install register ai editor',
    href: '/docs/mcp#installation',
  },
  {
    id: 'mcp-install-windsurf',
    page: 'MCP Server',
    section: 'Installation — Windsurf',
    keywords:
      'windsurf codeium mcp json mcpServers mcp_config.json config install register ai editor',
    href: '/docs/mcp#installation',
  },
  {
    id: 'mcp-install-vscode',
    page: 'MCP Server',
    section: 'Installation — VS Code',
    keywords:
      'vscode visual studio code github copilot mcp servers .vscode/mcp.json type stdio install register',
    href: '/docs/mcp#installation',
  },
  {
    id: 'mcp-tool-detect',
    page: 'MCP Server',
    section: 'detect_project',
    keywords:
      'detect project framework package manager typescript nextjs vite astro nuxt sveltekit angular tailwind auto-detect directory inspect',
    href: '/docs/mcp#detect-project',
  },
  {
    id: 'mcp-tool-plan',
    page: 'MCP Server',
    section: 'plan_setup',
    keywords:
      'plan setup eslint prettier tailwind husky commitlint shadcn config files install command advisory scaffolding',
    href: '/docs/mcp#plan-setup',
  },
  {
    id: 'mcp-tool-test',
    page: 'MCP Server',
    section: 'plan_test_setup',
    keywords:
      'plan test setup vitest jest cypress runner config scripts package.json advisory test runner scaffold',
    href: '/docs/mcp#plan-test-setup',
  },
  {
    id: 'mcp-tool-doctor',
    page: 'MCP Server',
    section: 'doctor_project',
    keywords:
      'doctor project health check findings read-only diagnose agent mcp',
    href: '/docs/mcp#doctor-project',
  },
  {
    id: 'mcp-workflow',
    page: 'MCP Server',
    section: 'Agent Workflow',
    keywords:
      'agent workflow detect plan apply write files run install command four step automation ai scaffold',
    href: '/docs/mcp#workflow',
  },

  // Contributing
  {
    id: 'contrib',
    page: 'Contributing',
    section: 'Contribution Workflow',
    keywords:
      'fork repository feature branch build test npm pr pull request MIT open source contribute contributing',
    href: '/docs/contributing#contributing',
  },
];

export function searchDocs(query: string): SearchEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  return SEARCH_INDEX.filter(
    (entry) =>
      entry.page.toLowerCase().includes(q) ||
      entry.section?.toLowerCase().includes(q) ||
      entry.keywords.toLowerCase().includes(q)
  ).slice(0, 10);
}
