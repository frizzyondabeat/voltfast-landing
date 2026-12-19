'use client';

import { VersionSwitcher } from './version-switcher';
import {
  DOCS_VERSIONS,
  type VersionLabels,
  versionForPath,
} from 'lib/docs-versions';
import { cn } from 'lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

interface DocsMobileNavProps {
  labels: VersionLabels;
}

export function DocsMobileNav({ labels }: DocsMobileNavProps) {
  const pathname = usePathname();
  const items = DOCS_VERSIONS[versionForPath(pathname)].nav;
  const activeRef = useRef<HTMLAnchorElement>(null);

  // The row scrolls sideways; keep the current page's pill in view.
  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [pathname]);

  const isActive = (href: string) => pathname === href;

  return (
    <nav
      aria-label="Docs section navigation"
      className="sticky top-[64px] z-40 flex w-full items-center border-b border-white/5 bg-[#131313]/95 backdrop-blur-md md:hidden"
    >
      {/* Version toggle stays put; only the page pills scroll. */}
      <div className="flex shrink-0 items-center gap-[10px] py-[10px] pr-[4px] pl-[16px]">
        <VersionSwitcher labels={labels} compact />
        <span aria-hidden className="h-[16px] w-px bg-white/10" />
      </div>
      <div
        className="flex min-w-0 flex-1 items-center gap-[6px] overflow-x-auto py-[10px] pr-[16px] pl-[6px]"
        style={
          {
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch',
          } as React.CSSProperties
        }
      >
        {items.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              ref={active ? activeRef : undefined}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'flex shrink-0 items-center gap-[6px] rounded-full px-[12px] py-[6px] font-mono text-[10px] font-bold tracking-[0.8px] whitespace-nowrap uppercase transition-colors',
                active
                  ? 'bg-[rgba(191,255,0,0.12)] text-[#bfff00] ring-[1px] ring-[rgba(191,255,0,0.2)]'
                  : 'text-[#6b7280] hover:bg-white/5 hover:text-[#e5e2e1]'
              )}
            >
              {active && (
                <span className="size-[5px] shrink-0 rounded-full bg-[#bfff00]" />
              )}
              {item.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
