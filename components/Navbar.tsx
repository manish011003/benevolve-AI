import { Button } from "./Button";
import { Logo } from "./Logo";

export function Navbar() {
  return (
    <header className="relative z-30 flex items-center justify-between px-2 pt-2 sm:px-4 sm:pt-3">
      <Logo />
      <Button href="#book" variant="nav">
        Book a Call
      </Button>
    </header>
  );
}
