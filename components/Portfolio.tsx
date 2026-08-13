import Image from "next/image";

const cases = [
  {
    src: "/projects/ledgerline.png",
    name: "Ledgerline",
    kind: "Internal finance CRUD",
    outcome: "Cut monthly close from 9 days to 2.",
  },
  {
    src: "/projects/askora.png",
    name: "Askora",
    kind: "LLM support wrapper",
    outcome: "Deflected 64% of tier-1 tickets in month one.",
  },
  {
    src: "/projects/northbound.png",
    name: "Northbound Ops",
    kind: "Logistics tracking tool",
    outcome: "Live status on 140+ weekly loads. Zero spreadsheet chase.",
  },
  {
    src: "/projects/fernweave.png",
    name: "Fernweave",
    kind: "Website + booking",
    outcome: "Filled three months of atelier slots in the first week.",
  },
];

export function Portfolio() {
  return (
    <section id="work" className="px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-center text-[11px] font-semibold tracking-[0.22em] text-ink uppercase">
          Selected work
        </p>
        <h2 className="mb-14 text-center text-[42px] leading-[0.95] font-bold tracking-[-0.04em] sm:text-[64px]">
          Built for the way
          <br />
          they actually operate.
        </h2>

        <div className="grid gap-6 sm:grid-cols-2">
          {cases.map((c) => (
            <article
              key={c.name}
              className="group overflow-hidden rounded-[28px] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.05)] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#ecece8]">
                <Image
                  src={c.src}
                  alt={c.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              </div>
              <div className="p-6">
                <div className="mb-2 flex items-baseline justify-between gap-3">
                  <h3 className="text-[20px] font-semibold tracking-tight">
                    {c.name}
                  </h3>
                  <span className="text-[12px] font-medium tracking-wide text-stone uppercase">
                    {c.kind}
                  </span>
                </div>
                <p className="text-[15px] text-mute">{c.outcome}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
