import { Tajawal } from "next/font/google";

// The app's font, self-hosted at build time (no requests to Google from visitors).
export const tajawal = Tajawal({ variable: "--font-ui", subsets: ["arabic", "latin"], weight: ["400", "500", "700", "800"], display: "swap" });
