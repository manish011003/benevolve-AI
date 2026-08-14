import { Button } from "./Button";
import { Polaroid } from "./Polaroid";

function SketchArrow() {
  return (
    <svg
      viewBox="0 0 140 90"
      fill="none"
      className="h-[70px] w-[110px] text-ink"
      aria-hidden
    >
      <path
        d="M18 72c18-4 32-18 48-32 14-12 28-22 52-28"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M104 8c6 2 12 4 16 4-4 4-8 10-10 16"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 68c-1 3 2 6 5 4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="relative isolate min-h-[calc(100svh-72px)] overflow-hidden">
      <div className="hero-glow pointer-events-none absolute inset-0" />

      <div className="pointer-events-none absolute inset-0 hidden xl:block">
        <Polaroid
          src="/projects/ledgerline.png"
          alt="Ledgerline finance dashboard"
          caption="Ledgerline"
          rotate={-8}
          width={228}
          className="pointer-events-auto absolute top-[8%] left-[3%] xl:left-[6%]"
        />
        <Polaroid
          src="/projects/askora.png"
          alt="Askora support inbox"
          caption="Askora"
          rotate={7}
          width={210}
          className="pointer-events-auto absolute top-[6%] right-[3%] xl:right-[7%]"
        />
        <Polaroid
          src="/projects/northbound.png"
          alt="Northbound Ops logistics tracker"
          caption="Northbound Ops"
          rotate={6}
          width={200}
          className="pointer-events-auto absolute bottom-[14%] left-[6%] xl:left-[10%]"
        />
        <Polaroid
          src="/projects/pulsecheck.png"
          alt="Pulsecheck insights dashboard"
          caption="Pulsecheck"
          rotate={-6}
          width={188}
          className="pointer-events-auto absolute top-[42%] right-[2%] xl:right-[4%]"
        />
        <div className="pointer-events-auto absolute right-[8%] bottom-[8%] xl:right-[12%]">
          <Polaroid
            src="/projects/fernweave.png"
            alt="Fernweave studio website"
            caption="Fernweave"
            rotate={-5}
            width={216}
          />
          <div className="absolute -bottom-2 -left-36 flex w-40 flex-col items-end">
            <p className="font-hand mb-1 text-right text-[20px] leading-tight text-ink">
              who&apos;s running their ops on spreadsheets still?!
            </p>
            <SketchArrow />
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex max-w-[720px] flex-col items-center px-6 pt-16 pb-10 text-center sm:pt-24 lg:pt-28">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-ink px-3 py-1.5 text-[12px] font-medium text-white">
          <span aria-hidden>🤝</span>
          In-House Software, Built Right
        </div>

        <p className="mb-5 text-[11px] font-semibold tracking-[0.22em] text-ink uppercase">
          One team. Any stack. Shipped fast.
        </p>

        <h1 className="text-[52px] leading-[0.9] font-bold tracking-[-0.045em] text-ink sm:text-[80px] lg:text-[96px]">
          Your Business,
          <br />
          Evolved.
        </h1>

        <p className="mt-7 max-w-[520px] text-[15px] leading-relaxed font-medium text-mute sm:text-[17px]">
          Custom in-house tools and business websites, live in weeks. No bloated
          agencies. No AI-template guesswork. No handing your ops team a Notion
          doc and hoping it works.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button href="/#book" variant="lime">
            Book a Call
          </Button>
          <Button href="/#work" variant="black">
            View Work
          </Button>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex max-w-lg justify-center gap-4 px-6 pb-10 xl:hidden">
        <Polaroid
          src="/projects/ledgerline.png"
          alt="Ledgerline finance dashboard"
          caption="Ledgerline"
          rotate={-6}
          width={168}
        />
        <Polaroid
          src="/projects/askora.png"
          alt="Askora support inbox"
          caption="Askora"
          rotate={5}
          width={168}
          className="mt-8"
        />
      </div>
    </section>
  );
}
