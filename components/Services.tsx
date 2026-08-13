const services = [
  {
    icon: "◈",
    title: "Business Websites",
    body: "Marketing sites, booking, e-commerce — built and shipped in weeks, not quarters.",
  },
  {
    icon: "▣",
    title: "In-House SaaS Tools",
    body: "Internal dashboards, CRUD systems, and workflow tools that replace the spreadsheet pile.",
  },
  {
    icon: "◎",
    title: "LLM-Wrapper Products",
    body: "AI features and full AI-native apps on Claude or GPT — for your team or your customers.",
  },
  {
    icon: "⟳",
    title: "Ongoing Support",
    body: "We don't disappear after launch. Monthly retainers for iteration, fixes, and the next thing.",
  },
];

export function Services() {
  return (
    <section id="services" className="px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <p className="mb-3 text-center text-[11px] font-semibold tracking-[0.22em] text-ink uppercase">
          What we ship
        </p>
        <h2 className="mb-14 text-center text-[42px] leading-[0.95] font-bold tracking-[-0.04em] sm:text-[64px]">
          From CRUD to Claude.
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {services.map((s) => (
            <article
              key={s.title}
              className="rounded-3xl border border-black/6 bg-white/70 p-7 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)]"
            >
              <div className="mb-5 grid size-10 place-items-center rounded-full bg-ink text-sm text-lime">
                {s.icon}
              </div>
              <h3 className="mb-2 text-[20px] font-semibold tracking-tight">
                {s.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-mute">{s.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
