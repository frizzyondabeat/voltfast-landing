import { CommandBox } from 'components/docs/command-box';
import { getBetaVersion } from 'lib/utils';

/** Shown while a beta newer than the stable release is on npm: the plain
 * `npx` command still installs the stable version, which lacks what the
 * beta adds. Renders nothing once the stable release catches up. */
export async function BetaNotice({ children }: { children: React.ReactNode }) {
  const beta = await getBetaVersion();
  if (!beta) return null;
  return (
    <aside
      aria-label="Beta release"
      className="flex w-full max-w-[720px] flex-col gap-[12px] rounded-[8px] border border-[rgba(184,246,0,0.25)] bg-[rgba(184,246,0,0.05)] p-[20px]"
    >
      <div className="flex items-center gap-[10px]">
        <span className="rounded-[2px] bg-[rgba(184,246,0,0.15)] px-[8px] py-[2px] font-mono text-[10px] tracking-[1px] text-[#b8f600] uppercase">
          Beta v{beta}
        </span>
      </div>
      <p className="text-[14px] leading-[22px] text-[#c3caac]">{children}</p>
      <CommandBox args="setup" tag="beta" />
    </aside>
  );
}
