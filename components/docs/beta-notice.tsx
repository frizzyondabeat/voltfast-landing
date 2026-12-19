import { CommandBox } from 'components/docs/command-box';
import { getV2Release } from 'lib/utils';

/** Shown only during the v2 beta, while the plain `npx` command still
 * installs v1. Renders nothing once 2.x is latest, even if a later beta
 * (2.1, 3.0) is published. */
export async function BetaNotice({
  children,
  withCommand = false,
}: {
  children: React.ReactNode;
  /** Show the beta setup command, for pages that have no command of their own. */
  withCommand?: boolean;
}) {
  const { beta } = await getV2Release();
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
      {withCommand && <CommandBox args="setup" />}
    </aside>
  );
}
