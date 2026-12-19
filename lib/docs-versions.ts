import type { NavItem } from 'components/docs/scroll-spy';
import type { V2Release } from 'lib/utils';

/**
 * Docs versions. v2 lives at /docs; v1 is a frozen copy of the v1.3 docs at
 * /docs/v1. Pages are matched across versions by their path after the
 * prefix, so /docs/features <-> /docs/v1/features.
 */
export type DocsVersionId = 'v2' | 'v1';

export interface DocsVersion {
  id: DocsVersionId;
  prefix: string;
  nav: NavItem[];
}

const V2_NAV: NavItem[] = [
  { name: 'Introduction', href: '/docs' },
  { name: 'Quick Start', href: '/docs/quick-start' },
  { name: 'Features', href: '/docs/features' },
  { name: 'CLI Reference', href: '/docs/cli' },
  { name: 'Supported Stacks', href: '/docs/supported-stacks' },
  { name: 'MCP Server', href: '/docs/mcp' },
  { name: 'Contributing', href: '/docs/contributing' },
];

const V1_NAV: NavItem[] = [
  { name: 'Introduction', href: '/docs/v1' },
  { name: 'Quick Start', href: '/docs/v1/quick-start' },
  { name: 'Features', href: '/docs/v1/features' },
  { name: 'Supported Stacks', href: '/docs/v1/supported-stacks' },
  { name: 'MCP Server', href: '/docs/v1/mcp' },
  { name: 'Contributing', href: '/docs/v1/contributing' },
];

export const DOCS_VERSIONS: Record<DocsVersionId, DocsVersion> = {
  v2: { id: 'v2', prefix: '/docs', nav: V2_NAV },
  v1: { id: 'v1', prefix: '/docs/v1', nav: V1_NAV },
};

export function versionForPath(pathname: string): DocsVersionId {
  return pathname === '/docs/v1' || pathname.startsWith('/docs/v1/')
    ? 'v1'
    : 'v2';
}

/** The same page in another version, or that version's introduction. */
export function pathInVersion(pathname: string, target: DocsVersionId): string {
  const from = DOCS_VERSIONS[versionForPath(pathname)];
  const to = DOCS_VERSIONS[target];
  const rest = pathname.slice(from.prefix.length); // '' or '/features'
  const candidate = to.prefix + rest;
  return to.nav.some((item) => item.href === candidate) ? candidate : to.prefix;
}

/**
 * Labels for the switcher. v2 is "beta" until 2.x is latest on npm; after that
 * it is "latest" and v1 is "legacy". Later betas (2.1, 3.0) change nothing.
 */
export function versionLabels(release: V2Release) {
  const { latest, beta } = release;
  const v1IsLatest = latest.startsWith('1.');
  return {
    // The tag already says beta, so drop the -beta.N suffix to fit.
    v2: beta ? `v${beta.split('-')[0]}` : v1IsLatest ? 'v2' : `v${latest}`,
    v2Tag: v1IsLatest ? 'beta' : 'latest',
    v1: v1IsLatest ? `v${latest}` : 'v1.3',
    v1Tag: v1IsLatest ? 'stable' : 'legacy',
  };
}

export type VersionLabels = ReturnType<typeof versionLabels>;
