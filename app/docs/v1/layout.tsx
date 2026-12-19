import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';

// v1 docs stay reachable for people on 1.x, but search engines are pointed
// at the current docs so the two versions do not compete.
export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

export default function DocsV1Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full flex-col gap-[48px]">
      <aside
        aria-label="Version notice"
        className="flex w-full flex-col gap-[4px] rounded-[8px] border border-white/10 bg-[#1c1b1b] px-[20px] py-[14px] text-[14px] leading-[22px] text-[#c3caac] sm:flex-row sm:items-center sm:justify-between sm:gap-[16px]"
      >
        <p>
          You&apos;re reading the docs for{' '}
          <span className="font-mono text-[#e5e2e1]">v1.3</span>, which supports
          Next.js and Vite.
        </p>
        <Link
          href="/docs"
          className="shrink-0 font-medium text-[#b8f600] hover:underline"
        >
          See v2 docs →
        </Link>
      </aside>
      {children}
    </div>
  );
}
