"use client";

import { useState } from "react";
import { composeMail, CONTACT_EMAIL } from "@/lib/contact";

const projects = [
  "Website",
  "Internal Tool",
  "AI Product",
  "Not sure yet",
];

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const project = String(data.get("project") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const href = composeMail({
      subject: `${project || "Project"} inquiry from ${name || "the site"}`,
      body: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Project: ${project}`,
        "",
        message,
      ].join("\n"),
    });

    window.location.href = href;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto mt-10 w-full max-w-lg text-left">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-medium text-white/55">
            Name
          </span>
          <input
            name="name"
            required
            autoComplete="name"
            placeholder="Your name"
            className="w-full rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-[15px] text-white outline-none placeholder:text-white/30 focus:border-lime"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-medium text-white/55">
            Email
          </span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className="w-full rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-[15px] text-white outline-none placeholder:text-white/30 focus:border-lime"
          />
        </label>
      </div>

      <label className="mt-3 block">
        <span className="mb-1.5 block text-[12px] font-medium text-white/55">
          What do you need?
        </span>
        <select
          name="project"
          required
          defaultValue=""
          className="w-full appearance-none rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-[15px] text-white outline-none focus:border-lime"
        >
          <option value="" disabled className="text-ink">
            Select a project type
          </option>
          {projects.map((p) => (
            <option key={p} value={p} className="text-ink">
              {p}
            </option>
          ))}
        </select>
      </label>

      <label className="mt-3 block">
        <span className="mb-1.5 block text-[12px] font-medium text-white/55">
          Message
        </span>
        <textarea
          name="message"
          required
          rows={4}
          placeholder="What's broken, and what would 'done' look like?"
          className="w-full resize-none rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-[15px] text-white outline-none placeholder:text-white/30 focus:border-lime"
        />
      </label>

      <button
        type="submit"
        className="mt-5 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-lime py-3.5 text-[13px] font-semibold tracking-[0.04em] text-ink uppercase transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_8px_24px_rgba(214,255,79,0.35)]"
      >
        Send message
      </button>

      <p className="mt-4 text-center text-[13px] text-white/45">
        {sent
          ? "Your mail app should be open — if it isn’t, email "
          : "Or email directly: "}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="text-lime underline-offset-2 hover:underline"
        >
          {CONTACT_EMAIL}
        </a>
      </p>
    </form>
  );
}
