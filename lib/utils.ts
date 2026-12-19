import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export async function getLatestVersion() {
  try {
    const res = await fetch(
      'https://registry.npmjs.org/@frizzyondabeat/volt-fast/latest',
      {
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      return '0.1.0';
    }

    const data = await res.json();
    return data.version || '0.1.0';
  } catch {
    return '0.1.0';
  }
}

/** The version on the npm `beta` tag, when it is newer than `latest` (a
 * prerelease of the next major, say). Null once the stable release catches
 * up, so beta notices disappear by themselves. */
export async function getBetaVersion(): Promise<string | null> {
  const tags = await getDistTags();
  if (!tags?.beta || !tags.latest) return null;
  return compareCore(tags.beta, tags.latest) > 0 ? tags.beta : null;
}

/** npm's dist-tags for the package, or null when the registry can't be read. */
async function getDistTags(): Promise<{ latest?: string; beta?: string } | null> {
  try {
    const res = await fetch(
      'https://registry.npmjs.org/-/package/@frizzyondabeat/volt-fast/dist-tags',
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export const PACKAGE = '@frizzyondabeat/volt-fast';

export interface V2Release {
  latest: string;
  /** The 2.x prerelease on npm's beta tag, while 1.x is still latest. */
  beta: string | null;
  /** True until 2.x becomes latest. A later beta (2.1, 3.0) never flips it back. */
  inBeta: boolean;
  /** Package spec that installs v2: `PACKAGE@beta` during the beta, else `PACKAGE`. */
  pkg: string;
}

/** Where the v2 rollout stands, so v2 docs show commands that install v2.
 * When npm can't be read, commands keep `@beta`: it installs v2 both during
 * the beta and after it, while the plain package would install v1 today. */
export async function getV2Release(): Promise<V2Release> {
  const tags = await getDistTags();
  if (!tags?.latest) {
    return { latest: 'unknown', beta: null, inBeta: true, pkg: `${PACKAGE}@beta` };
  }
  const { latest } = tags;
  const newerBeta =
    tags.beta && compareCore(tags.beta, latest) > 0 ? tags.beta : null;
  const beta =
    latest.startsWith('1.') && newerBeta?.startsWith('2.') ? newerBeta : null;
  return {
    latest,
    beta,
    inBeta: beta !== null,
    pkg: beta ? `${PACKAGE}@beta` : PACKAGE,
  };
}

/** Compares the MAJOR.MINOR.PATCH part of two versions. */
function compareCore(a: string, b: string): number {
  const parse = (v: string) => v.split('-')[0].split('.').map(Number);
  const [pa, pb] = [parse(a), parse(b)];
  for (let i = 0; i < 3; i++) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}
