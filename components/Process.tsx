const steps = [
  {
    n: "01",
    title: "Discovery call",
    body: "Thirty minutes. What you need, who uses it, what 'done' looks like. No deck.",
  },
  {
    n: "02",
    title: "Scoped build plan",
    body: "A written scope, stack, and timeline. You know the price and the ship date before we write a line.",
  },
  {
    n: "03",
    title: "Build & weekly demos",
    body: "You see working software every week. Feedback lands in the next sprint, not a post-launch surprise.",
  },
  {
    n: "04",
    title: "Launch + handoff",
    body: "Live in production, docs for your team, and optional retainer if you want us on the hook after.",
  },
];

export function Process() {
  return (
    <section id="process" className="px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <p className="mb-3 text-center text-[11px] font-semibold tracking-[0.22em] text-ink uppercase">
          No mystery process
        </p>
        <h2 className="mb-14 text-center text-[42px] leading-[0.95] font-bold tracking-[-0.04em] sm:text-[64px]">
          How We Work
        </h2>

        <ol className="grid gap-px overflow-hidden rounded-3xl border border-black/8 bg-black/8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li key={step.n} className="bg-paper p-7">
              <span className="mb-6 block text-[28px] font-bold tracking-tight text-ink/20">
                {step.n}
              </span>
              <h3 className="mb-2 text-[17px] font-semibold tracking-tight">
                {step.title}
              </h3>
              <p className="text-[14px] leading-relaxed text-mute">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
