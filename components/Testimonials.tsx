const quotes = [
  {
    text: "We stopped paying three freelancers to argue in a Slack thread. Benevolve shipped the tool, trained the team, and left us a system we actually own.",
    name: "Priya Raman",
    company: "Northbound Ops",
  },
  {
    text: "Every other shop wanted to 'explore an AI strategy.' These people asked what tickets we wanted to kill, then built Askora. It was in production in five weeks.",
    name: "Marcus Hale",
    company: "Askora",
  },
];

export function Testimonials() {
  return (
    <section className="px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <p className="mb-12 text-center text-[11px] font-semibold tracking-[0.22em] text-ink uppercase">
          From the people who use it
        </p>
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          {quotes.map((q) => (
            <blockquote key={q.name}>
              <p className="text-[22px] leading-[1.25] font-semibold tracking-tight text-ink sm:text-[26px]">
                “{q.text}”
              </p>
              <footer className="mt-6 text-[14px] text-mute">
                <span className="font-semibold text-ink">{q.name}</span>
                {" — "}
                {q.company}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
