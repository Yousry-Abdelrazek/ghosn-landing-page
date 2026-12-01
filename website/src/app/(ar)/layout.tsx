import "../globals.css";

import { tajawal } from "@/fonts";
import { metaFor } from "@/meta";

export { viewport } from "@/meta";
export const metadata = metaFor("ar");

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={tajawal.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
