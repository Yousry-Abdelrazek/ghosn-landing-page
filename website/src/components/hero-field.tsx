"use client";

/** The hero field: the farm's greenhouses, shown by production, harvest,
 * irrigation or pests (like the app's "view by"). It cycles through the views
 * by itself until the visitor picks one; tapping a greenhouse reads it. */
import { useEffect, useRef, useState } from "react";

import type { Content, Tone, ViewKey } from "@/content";
import { withBase } from "@/base";

const VIEWS: ViewKey[] = ["production", "harvest", "irrigation", "pests"];
const T = (s: string) => s.split("") as Tone[];
const TONES: Record<ViewKey, Tone[]> = {
  production: T("ggggyggggrggygggyggggngggygg"),
  harvest: T("ggnggggyggnnggggggngggggnggg"),
  irrigation: T("gggggyggggggggrgggyggggggggg"),
  pests: T("gggyggggrgygryggggngggggyggg"),
};
const TONE_CLASS: Record<Tone, string> = { g: "lp-green", y: "lp-yellow", r: "lp-red", n: "lp-none" };
const DOT: Record<Tone, string> = { g: "bg-st-green-fill", y: "bg-st-yellow-fill", r: "bg-st-red-fill", n: "bg-muted-foreground/50" };
const CYCLE_MS = 3400;

const codeOf = (i: number) => `C1-E${Math.floor(i / 7) + 1}-0${(i % 7) + 1}`;
const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

function linesFor(v: ViewKey, i: number, t: Tone, c: Content["hero"], lang: "ar" | "en"): string[] {
  const num = (n: number) => n.toLocaleString(lang === "ar" ? "en" : "en");
  if (v === "production") {
    const p = c.views.production;
    if (t === "n") return [p.empty];
    const pct = t === "g" ? 95 + (i * 7) % 12 : t === "y" ? 82 + (i * 5) % 12 : 61 + (i * 3) % 15;
    return [`${p.crops[i % 4]} · ${p.stage} ${p.stages[(i * 7) % 3]}`, `${pct}% ${p.ofPlan}`];
  }
  if (v === "harvest") {
    const h = c.views.harvest;
    if (t === "n") return [h.notYet];
    const kg = t === "g" ? 380 + (i * 37) % 420 : 90 + (i * 13) % 120;
    return [`${num(kg)} ${h.kg}`, `${2 + (i % 4)} ${h.batches}`];
  }
  if (v === "irrigation") {
    const r = c.views.irrigation;
    if (t === "n") return [r.reading.n];
    return [`${r.last} ${6 + (i % 3)}:${(i * 7) % 6}0 · ${num(800 + (i * 53) % 600)} ${r.liters}`, r.reading[t]];
  }
  return [...c.views.pests.lines[t]];
}

export function HeroField({ c, lang }: { c: Content["hero"]; lang: "ar" | "en" }) {
  const [view, setView] = useState<ViewKey>("production");
  const [sel, setSel] = useState(4); // a healthy one to start
  const auto = useRef(true);

  // Show every angle once by itself, until the visitor takes over.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let k = 0;
    const id = window.setInterval(() => {
      if (!auto.current) return window.clearInterval(id);
      k = (k + 1) % VIEWS.length;
      setView(VIEWS[k]);
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, []);

  const tones = TONES[view];
  const tone = tones[sel];
  const v = c.views[view];

  return (
    <figure className="relative mx-auto w-full max-w-[600px]" aria-label={c.fieldLabel}>
      <div className="rounded-[28px] border bg-card p-4 shadow-float sm:p-6">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="me-1 text-[13.5px] text-muted-foreground">{c.viewBy}</span>
          {VIEWS.map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={view === k}
              onClick={() => {
                auto.current = false;
                setView(k);
              }}
              className={cx(
                "rounded-full border px-3 py-1 text-[14px] transition-colors",
                view === k ? "border-primary bg-primary font-bold text-primary-foreground" : "bg-background hover:border-primary hover:text-primary",
              )}
            >
              {c.views[k].label}
            </button>
          ))}
        </div>
        <div className="lp-field">
          {tones.map((t, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                auto.current = false;
                setSel(i);
              }}
              aria-pressed={sel === i}
              aria-label={`${codeOf(i)}: ${v.tones[t]}`}
              className={cx("lp-tunnel lp-recolor cursor-pointer hover:-translate-y-0.5", TONE_CLASS[t], sel === i && "lp-sel")}
              style={{ "--i": i } as React.CSSProperties}
            />
          ))}
        </div>
        <p className="mt-3 text-center text-[13px] text-muted-foreground">{c.tap}</p>
      </div>

      <figcaption className="relative z-10 -mt-5 ms-3 w-[min(82%,350px)] rounded-2xl border bg-card p-4 text-start shadow-float sm:ms-8" aria-live="polite">
        <p className="mb-2 flex items-center gap-2 text-[14px] font-bold text-ink">
          <bdi className="rounded-md bg-muted px-1.5 text-[13px]">{codeOf(sel)}</bdi>
          <span className={cx("size-2 rounded-full", DOT[tone])} aria-hidden />
          {v.tones[tone]}
        </p>
        <ul className="space-y-1">
          {linesFor(view, sel, tone, c, lang).map((line, n) => (
            <li key={`${view}-${sel}-${n}`} className="lp-line text-[14px] leading-snug text-muted-foreground" style={{ "--n": n } as React.CSSProperties}>
              {line}
            </li>
          ))}
        </ul>
      </figcaption>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={withBase("/ghosn-ai.webp")} alt={c.mascotAlt} width={360} height={485} className="lp-bob pointer-events-none absolute -bottom-4 end-0 z-20 h-auto w-[112px] select-none drop-shadow-lg sm:end-2 sm:w-[150px]" />
    </figure>
  );
}
