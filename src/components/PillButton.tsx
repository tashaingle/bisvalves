import Link from "next/link";

// The site's main call to action: a solid bar with its own square arrow
// button beside it. "light" is for use on white or pale panels.
export function PillButton({
  href,
  children,
  tone = "brand",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  tone?: "brand" | "white" | "outline";
  className?: string;
}) {
  const fill = {
    brand: "bg-brass-bright text-white group-hover:bg-brass-deep",
    white: "bg-white text-ink group-hover:bg-white/85",
    outline: "border border-current text-current group-hover:bg-white/8",
  }[tone];

  const external = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
  const inner = (
    <>
      <span
        className={`flex h-12 min-w-[13rem] items-center justify-center rounded-[6px] px-7 text-[14px] font-semibold tracking-[0.03em] transition-colors ${fill}`}
      >
        {children}
      </span>
      <span
        aria-hidden
        className={`grid h-12 w-12 place-items-center rounded-[6px] transition-colors ${fill}`}
      >
        <svg
          viewBox="0 0 16 16"
          width="14"
          height="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          className="transition-transform duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
        >
          <path d="M4 12 12 4M6 4h6v6" />
        </svg>
      </span>
    </>
  );

  const cls = `group inline-flex gap-1 ${className}`;
  return external ? (
    <a href={href} className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
