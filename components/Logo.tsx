export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" className={`inline-flex items-center gap-1.5 ${className}`}>
      <span className="text-[17px] font-semibold tracking-tight text-ink">
        Benevolve
      </span>
      <span className="rounded-full bg-ink px-2 py-0.5 text-[13px] font-semibold leading-none tracking-tight text-white">
        AI
      </span>
    </a>
  );
}
