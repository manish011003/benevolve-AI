import { Button } from "./Button";
import { Logo } from "./Logo";

export function Navbar() {
  return (
    <header className="relative z-30 flex items-center justify-between px-2 pt-2 sm:px-4 sm:pt-3">
      <Logo />
      <div className="flex items-center gap-5">
        <a
          href="/about"
          className="text-[13px] font-semibold tracking-[0.04em] text-ink uppercase transition-opacity hover:opacity-60"
        >
          About
        </a>
        <Button href="/#book" variant="nav">
          Book a Call
        </Button>
      </div>
    </header>
  );
}
