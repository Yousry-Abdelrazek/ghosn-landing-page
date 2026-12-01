/** How visitors reach the Ghosn team: the contact buttons on the site.
 * A build can override them, e.g. NEXT_PUBLIC_CONTACT_EMAIL=… npm run build;
 * a button shows only for what is set. */
export const contact = {
  email: (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "mohammedmohsen0404@gmail.com").trim(),
  // international format, digits only (wa.me links)
  whatsapp: (process.env.NEXT_PUBLIC_CONTACT_WHATSAPP ?? "201017350404").replace(/\D/g, ""),
};
