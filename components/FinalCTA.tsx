import { ContactForm } from "./ContactForm";

export function FinalCTA() {
  return (
    <section id="book" className="px-6 pb-8">
      <div className="mx-auto max-w-6xl rounded-[32px] bg-ink px-8 py-16 sm:px-16 sm:py-20">
        <p className="mb-4 text-center text-[11px] font-semibold tracking-[0.22em] text-lime uppercase">
          Ready when you are
        </p>
        <h2 className="mx-auto max-w-3xl text-center text-[36px] leading-[0.95] font-bold tracking-[-0.04em] text-white sm:text-[56px]">
          Let&apos;s build the thing your business actually needs.
        </h2>
        <p className="mx-auto mt-6 max-w-md text-center text-[15px] text-white/60">
          Tell us what&apos;s broken. We&apos;ll tell you if we&apos;re the right
          team — and what it takes to ship.
        </p>
        <ContactForm />
      </div>
    </section>
  );
}
