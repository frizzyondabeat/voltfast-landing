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
  } catch (error) {
    return '0.1.0';
  }
}

/** The version on the npm `beta` tag, when it is newer than `latest` (a
 * prerelease of the next major, say). Null once the stable release catches
 * up, so beta notices disappear by themselves. */
export async function getBetaVersion(): Promise<string | null> {
  try {
    const res = await fetch(
      'https://registry.npmjs.org/-/package/@frizzyondabeat/volt-fast/dist-tags',
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return null;
    const tags: { latest?: string; beta?: string } = await res.json();
    if (!tags.beta || !tags.latest) return null;
    return compareCore(tags.beta, tags.latest) > 0 ? tags.beta : null;
  } catch {
    return null;
  }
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
