import "../globals.css";

import { tajawal } from "@/fonts";
import { metaFor } from "@/meta";

export { viewport } from "@/meta";
export const metadata = metaFor("en");

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={tajawal.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
