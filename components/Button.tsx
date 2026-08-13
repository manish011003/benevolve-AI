type Variant = "lime" | "black" | "nav" | "white";

const styles: Record<Variant, { btn: string; icon: string; arrow: string }> = {
  lime: {
    btn: "bg-lime text-ink hover:shadow-[0_8px_24px_rgba(214,255,79,0.35)]",
    icon: "bg-ink",
    arrow: "text-lime",
  },
  black: {
    btn: "bg-ink text-white hover:shadow-[0_8px_24px_rgba(10,10,10,0.22)]",
    icon: "bg-white",
    arrow: "text-ink",
  },
  nav: {
    btn: "bg-ink text-white hover:shadow-[0_8px_24px_rgba(10,10,10,0.22)]",
    icon: "bg-lime",
    arrow: "text-ink",
  },
  white: {
    btn: "bg-white text-ink hover:shadow-[0_8px_24px_rgba(255,255,255,0.18)]",
    icon: "bg-ink",
    arrow: "text-white",
  },
};

function Arrow({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Button({
  href,
  variant,
  children,
  className = "",
}: {
  href: string;
  variant: Variant;
  children: React.ReactNode;
  className?: string;
}) {
  const s = styles[variant];

  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2.5 rounded-full py-1.5 pl-5 pr-1.5 text-[13px] font-semibold tracking-[0.04em] uppercase transition-all duration-200 hover:scale-[1.03] ${s.btn} ${className}`}
    >
      {children}
      <span className={`grid size-8 place-items-center rounded-full ${s.icon}`}>
        <Arrow className={`size-3.5 ${s.arrow}`} />
      </span>
    </a>
  );
}
