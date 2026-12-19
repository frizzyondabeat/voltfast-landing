import { CopyButton } from 'components/ui/copy-button';
import { cn } from 'lib/utils';

/** A copyable `npx @frizzyondabeat/volt-fast …` command. `args` is what
 * follows the package name, including an `@beta` tag when given. */
export function CommandBox({
  args,
  tag,
  className,
}: {
  args: string;
  tag?: string;
  className?: string;
}) {
  const pkg = `@frizzyondabeat/volt-fast${tag ? `@${tag}` : ''}`;
  return (
    <div
      className={cn(
        'flex w-full items-start justify-between gap-[12px] rounded-[6px] border border-white/5 bg-[#0e0e0e] py-[10px] pr-[10px] pl-[16px]',
        className
      )}
    >
      <code className="font-mono text-[12px] leading-[18px] break-all text-[#e5e2e1] md:text-[13px]">
        <span className="mr-[8px] text-[#b8f600]">$</span>
        npx {pkg} {args}
      </code>
      <CopyButton
        className="shrink-0"
        npmCommand={`npx ${pkg} ${args}`}
        pnpmCommand={`pnpx ${pkg} ${args}`}
        bunCommand={`bunx ${pkg} ${args}`}
      />
    </div>
  );
}
