import { CONTACT_EMAIL } from "@/lib/contact";
import { Logo } from "./Logo";

const links = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#pricing", label: "Pricing" },
  { href: "#process", label: "Process" },
  { href: "#book", label: "Book a call" },
];

export function Footer() {
  return (
    <footer className="px-6 pt-16 pb-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-[14px] text-mute">
            Business + Evolve. Custom software for founders who are done
            stitching tools together.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] font-medium">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-ink/80 transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="text-[14px]">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-medium text-ink hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
          <div className="mt-2 flex gap-4 text-mute">
            <a href="https://x.com" className="hover:text-ink">
              X
            </a>
            <a href="https://linkedin.com" className="hover:text-ink">
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      <p className="mx-auto mt-12 max-w-6xl text-[12px] text-stone">
        © {new Date().getFullYear()} Benevolve AI. All rights reserved.
      </p>
    </footer>
  );
}
