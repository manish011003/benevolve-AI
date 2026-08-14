import type { Metadata } from "next";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "About — Benevolve AI",
  description:
    "Benevolve AI is a two-founder software studio in Bengaluru, India. Manish Biswas and Edmand Debbarma build custom in-house tools and business websites.",
};

const founders = [
  {
    initials: "MB",
    name: "Manish Biswas",
    role: "Co-founder",
    bio: "Manish runs product and engineering. He builds the systems — React, Next.js, Supabase, Claude/GPT — and stays on the hook until they're in production, not a slide deck.",
  },
  {
    initials: "ED",
    name: "Edmand Debbarma",
    role: "Co-founder",
    bio: "Edmand is the other half of every call. He keeps the scope honest, the timeline real, and the thing that ships the thing the client actually asked for.",
  },
];

export default function AboutPage() {
  return (
    <div className="relative pb-6">
      <div className="px-4 pt-4 sm:px-6 sm:pt-5">
        <Navbar />

        <section className="relative isolate overflow-hidden">
          <div className="hero-glow pointer-events-none absolute inset-0" />
          <div className="relative z-10 mx-auto flex max-w-[760px] flex-col items-center px-6 pt-16 pb-20 text-center sm:pt-24">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-ink px-3 py-1.5 text-[12px] font-medium text-white">
              <span aria-hidden>📍</span>
              Bengaluru, India
            </div>
            <p className="mb-5 text-[11px] font-semibold tracking-[0.22em] text-ink uppercase">
              Two founders. One studio. No bloated bench.
            </p>
            <h1 className="text-[44px] leading-[0.9] font-bold tracking-[-0.045em] text-ink sm:text-[72px] lg:text-[84px]">
              The people
              <br />
              behind the build.
            </h1>
            <p className="mt-7 max-w-[540px] text-[15px] leading-relaxed font-medium text-mute sm:text-[17px]">
              Benevolve AI is a software studio based in Bengaluru. We build
              custom in-house tools and business websites — the work founders
              usually split across freelancers, then regret.
            </p>
          </div>
        </section>
      </div>

      <section className="px-6 py-8 sm:py-12">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-[11px] font-semibold tracking-[0.22em] text-ink uppercase">
            Why we exist
          </p>
          <h2 className="mb-6 text-[32px] leading-[0.95] font-bold tracking-[-0.04em] sm:text-[44px]">
            A company, not a marketplace tab.
          </h2>
          <div className="space-y-5 text-[16px] leading-relaxed text-mute sm:text-[17px]">
            <p>
              We started Benevolve — Business + Evolve — in Bengaluru because
              the options were bad. Hire a freelancer and hope they&apos;re
              still around in six weeks. Or paste a prompt into an AI website
              builder and ship something that looks like everyone else.
            </p>
            <p>
              We&apos;re two founders who write the code, get on the call, and
              own the ship date. Internal CRUD tools, marketing sites, LLM
              wrappers — if it&apos;s software your business actually has to
              run on, we&apos;ll build it.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 text-center text-[11px] font-semibold tracking-[0.22em] text-ink uppercase">
            The team
          </p>
          <h2 className="mb-14 text-center text-[32px] leading-[0.95] font-bold tracking-[-0.04em] sm:text-[44px]">
            Both founders. No account managers.
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {founders.map((person) => (
              <article
                key={person.name}
                className="overflow-hidden rounded-[28px] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.05)]"
              >
                <div className="grid aspect-[5/3] place-items-center bg-ink">
                  <span className="text-[56px] font-bold tracking-tight text-lime sm:text-[72px]">
                    {person.initials}
                  </span>
                </div>
                <div className="p-7">
                  <p className="text-[12px] font-semibold tracking-[0.16em] text-stone uppercase">
                    {person.role}
                  </p>
                  <h3 className="mt-1 text-[24px] font-semibold tracking-tight">
                    {person.name}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-mute">
                    {person.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 rounded-[28px] border border-black/8 bg-white/70 px-8 py-10 sm:flex-row sm:items-center sm:px-12">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-ink uppercase">
              Where we work
            </p>
            <h2 className="mt-2 text-[28px] leading-tight font-bold tracking-tight sm:text-[36px]">
              Bengaluru, India
            </h2>
            <p className="mt-2 max-w-md text-[15px] text-mute">
              We&apos;re based here. We ship for teams anywhere. The timezone
              is IST — replies land the same day, not next sprint.
            </p>
          </div>
          <p className="font-hand text-[28px] leading-none text-ink">
            come say hi
          </p>
        </div>
      </section>

      <FinalCTA />
      <Footer />
    </div>
  );
}
