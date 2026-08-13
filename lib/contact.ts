export const CONTACT_EMAIL = "m4n15hb3@gmail.com";

export function composeMail({
  subject,
  body,
}: {
  subject?: string;
  body?: string;
} = {}) {
  const parts: string[] = [];
  if (subject) parts.push(`subject=${encodeURIComponent(subject)}`);
  if (body) parts.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${CONTACT_EMAIL}${parts.length ? `?${parts.join("&")}` : ""}`;
}

export const BOOK_MAIL = composeMail({
  subject: "Book a call — Benevolve AI",
});
