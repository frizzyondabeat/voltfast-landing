'use client';

import {
  type DocsVersionId,
  type VersionLabels,
  pathInVersion,
  versionForPath,
} from 'lib/docs-versions';
import { cn } from 'lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface VersionSwitcherProps {
  labels: VersionLabels;
  className?: string;
  /** Single-line pills for the mobile nav bar. */
  compact?: boolean;
}

/** Two links, one per docs version, each pointing at the current page in
 * that version (or its introduction when the page does not exist there). */
export function VersionSwitcher({
  labels,
  className,
  compact,
}: VersionSwitcherProps) {
  const pathname = usePathname();
  const current = versionForPath(pathname);

  const options: { id: DocsVersionId; label: string; tag: string }[] = [
    { id: 'v2', label: labels.v2, tag: labels.v2Tag },
    { id: 'v1', label: labels.v1, tag: labels.v1Tag },
  ];

  return (
    <div
      role="group"
      aria-label="Documentation version"
      className={cn(
        'flex gap-[4px] rounded-[8px] border border-white/10 bg-[#0e0e0e] p-[4px]',
        compact ? 'shrink-0 rounded-full p-[2px]' : 'w-full',
        className
      )}
    >
      {options.map((option) => {
        const active = option.id === current;
        return (
          <Link
            key={option.id}
            href={pathInVersion(pathname, option.id)}
            aria-current={active ? 'true' : undefined}
            className={cn(
              'flex min-w-0 items-center font-mono transition-colors',
              compact
                ? 'rounded-full px-[10px] py-[4px]'
                : 'flex-1 flex-col rounded-[6px] px-[8px] py-[6px]',
              active
                ? 'bg-[rgba(191,255,0,0.12)] text-[#bfff00] ring-[1px] ring-[rgba(191,255,0,0.2)]'
                : 'text-[#9ca3af] hover:bg-white/5 hover:text-[#e5e2e1]'
            )}
          >
            <span
              className={cn(
                'max-w-full truncate font-bold',
                compact
                  ? 'text-[10px] leading-[14px]'
                  : 'text-[12px] leading-[16px]'
              )}
            >
              {compact ? option.id : option.label}
            </span>
            {!compact && (
              <span className="text-[9px] leading-[12px] tracking-[0.8px] uppercase opacity-70">
                {option.tag}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}
