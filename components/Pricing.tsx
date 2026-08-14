import { Button } from "./Button";

const tiers = [
  {
    name: "Website",
    price: "$6k",
    blurb: "A site that looks like you and books the next job.",
    featured: false,
    items: [
      "Marketing site, 5–8 pages",
      "CMS for the pages you'll actually edit",
      "Booking or Stripe checkout",
      "Ship in 2–3 weeks",
    ],
  },
  {
    name: "Internal Tool",
    price: "$12k",
    blurb: "The dashboard your ops team has been mocking up in Notion.",
    featured: true,
    items: [
      "Auth, roles, and a real database",
      "CRUD + the workflows around it",
      "Weekly demos until it's live",
      "Ship in 3–5 weeks",
    ],
  },
  {
    name: "AI Product",
    price: "$18k",
    blurb: "An LLM wrapper that does one job extremely well.",
    featured: false,
    items: [
      "Claude / GPT integration, not a toy",
      "Prompting, evals, and guardrails",
      "Usage metering if you need it",
      "Ship in 4–6 weeks",
    ],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-center text-[11px] font-semibold tracking-[0.22em] text-ink uppercase">
          Starting points
        </p>
        <h2 className="mb-4 text-center text-[42px] leading-[0.95] font-bold tracking-[-0.04em] sm:text-[64px]">
          Clear scopes. Real dates.
        </h2>
        <p className="mx-auto mb-14 max-w-md text-center text-[15px] text-mute">
          Fixed-price builds. You get a number and a ship week before we start —
          not a running tab.
        </p>

        <div className="grid gap-4 lg:grid-cols-3">
          {tiers.map((tier) => (
            <article
              key={tier.name}
              className={`flex flex-col rounded-[28px] p-7 ${
                tier.featured
                  ? "bg-ink text-white"
                  : "border border-black/8 bg-white/80"
              }`}
            >
              <p
                className={`text-[12px] font-semibold tracking-[0.16em] uppercase ${
                  tier.featured ? "text-lime" : "text-stone"
                }`}
              >
                {tier.name}
              </p>
              <p className="mt-4 text-[40px] leading-none font-bold tracking-tight">
                {tier.price}
                <span
                  className={`ml-1 text-[14px] font-medium ${
                    tier.featured ? "text-white/50" : "text-stone"
                  }`}
                >
                  from
                </span>
              </p>
              <p
                className={`mt-3 text-[14px] leading-relaxed ${
                  tier.featured ? "text-white/70" : "text-mute"
                }`}
              >
                {tier.blurb}
              </p>
              <ul className="mt-6 mb-8 flex flex-1 flex-col gap-2.5">
                {tier.items.map((item) => (
                  <li key={item} className="flex gap-2 text-[14px]">
                    <span
                      className={tier.featured ? "text-lime" : "text-ink"}
                      aria-hidden
                    >
                      →
                    </span>
                    <span
                      className={tier.featured ? "text-white/85" : "text-mute"}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <Button
                href="/#book"
                variant={tier.featured ? "lime" : "black"}
                className="self-start"
              >
                View Full Pricing
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
