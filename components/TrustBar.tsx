const stack = [
  "React",
  "Next.js",
  "Supabase",
  "OpenAI / Claude",
  "Stripe",
];

export function TrustBar() {
  return (
    <section className="relative z-10 border-y border-black/8 px-6 py-5">
      <p className="text-center text-[12px] font-medium tracking-[0.08em] text-stone uppercase">
        Built with{" "}
        {stack.map((item, i) => (
          <span key={item}>
            <span className="text-ink/70">{item}</span>
            {i < stack.length - 1 ? (
              <span className="mx-2 text-stone">·</span>
            ) : null}
          </span>
        ))}
      </p>
    </section>
  );
}
