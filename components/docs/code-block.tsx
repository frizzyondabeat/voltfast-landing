/** A static, preformatted code sample with an optional file label. */
export function CodeBlock({
  label,
  children,
}: {
  label?: string;
  children: string;
}) {
  return (
    <figure className="w-full overflow-hidden rounded-[8px] border border-white/5 bg-[#0e0e0e]">
      {label && (
        <figcaption className="border-b border-white/5 px-[16px] py-[8px] font-mono text-[11px] text-[#9ca3af]">
          {label}
        </figcaption>
      )}
      <pre className="overflow-x-auto p-[16px] font-mono text-[12px] leading-[20px] text-[#e5e2e1] md:text-[13px]">
        <code>{children}</code>
      </pre>
    </figure>
  );
}
