"use client";

/** A day on the farm, told by its people: a row of greenhouses under a sky
 * that goes from dawn to evening, and under it the five people of the day.
 * The sun stands over whoever is working and their card lights up; it plays
 * by itself while on screen, and picking a person stops it there. */
import { Basket, ChartLineUp, ClipboardText, Drop, MagnifyingGlass } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";

import type { Content } from "@/content";

type How = Content["how"];
const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");
const STEP_MS = 2600;
const ICONS = { work: ClipboardText, check: MagnifyingGlass, water: Drop, harvest: Basket, summary: ChartLineUp } as const;

// sky (top -> bottom) and sun colour for each hour
const SKY = [
  ["#ffd7b5", "#fff3e8", "#ffae5c"],
  ["#cde7fb", "#eef7fd", "#ffd04a"],
  ["#bcdffa", "#e9f5fd", "#ffd84a"],
  ["#ffe2ae", "#fff6e4", "#ffbd4a"],
  ["#f5b48e", "#fbe2d2", "#ff8648"],
];
const TUNNELS = 16;

export function DaySun({ c, lang }: { c: How; lang: "ar" | "en" }) {
  const n = c.stops.length;
  const [on, setOn] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const [calm, setCalm] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => setCalm(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto || !inView || calm) return;
    const id = window.setTimeout(() => setOn((k) => (k + 1) % n), STEP_MS);
    return () => window.clearTimeout(id);
  }, [auto, inView, calm, on, n]);

  const pick = (k: number) => {
    setAuto(false);
    setOn(k);
  };
  const onKey = (e: React.KeyboardEvent) => {
    const fwd = lang === "ar" ? "ArrowLeft" : "ArrowRight";
    const back = lang === "ar" ? "ArrowRight" : "ArrowLeft";
    let k = on;
    if (e.key === fwd || e.key === "ArrowDown") k = Math.min(n - 1, on + 1);
    else if (e.key === back || e.key === "ArrowUp") k = Math.max(0, on - 1);
    else return;
    e.preventDefault();
    pick(k);
    cards.current[k]?.focus();
  };

  // the sun stands over the active person's card, on an arc
  const x = ((on + 0.5) / n) * 100;
  const y = 72 - Math.sin(Math.PI * ((on + 0.5) / n)) * 50;

  return (
    <div ref={box} className="mt-10">
      {/* the sky and the farm */}
      <div className="relative h-[150px] overflow-hidden rounded-[28px] border sm:h-[190px]" aria-hidden>
        {SKY.map(([a, b], k) => (
          <div key={k} className="lp-sky absolute inset-0" style={{ background: `linear-gradient(${a}, ${b})`, opacity: on === k ? 1 : 0 }} />
        ))}
        <div
          className="lp-sun absolute size-11 -translate-x-1/2 -translate-y-1/2 rounded-full sm:size-14"
          style={{ insetInlineStart: `${x}%`, top: `${y}%`, background: SKY[on][2], boxShadow: `0 0 0 10px ${SKY[on][2]}33, 0 0 40px 12px ${SKY[on][2]}66` }}
        />
        <div className="absolute inset-x-0 bottom-8 flex items-end justify-between gap-1 px-3 sm:gap-2 sm:px-5">
          {Array.from({ length: TUNNELS }, (_, i) => (
            <span
              key={i}
              className={cx(
                "h-8 flex-1 rounded-[50%_50%_4px_4px/70%_70%_4px_4px] border-2 sm:h-11",
                i >= 9 && "hidden sm:block",
                i % 5 === 2 ? "border-st-green-fill bg-[#cfe9c6]" : "border-st-green-fill/70 bg-st-green-bg",
              )}
            />
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-8 bg-[#cfe3c3]" />
      </div>

      {/* the people of the day */}
      <ol role="tablist" aria-label={c.title} onKeyDown={onKey} className="mt-4 grid gap-3 lg:grid-cols-5">
        {c.stops.map((s, i) => {
          const Icon = ICONS[s.icon];
          const active = on === i;
          return (
            <li key={s.time} className="relative">
              <button
                ref={(el) => {
                  cards.current[i] = el;
                }}
                role="tab"
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                onClick={() => pick(i)}
                className={cx(
                  "lp-person flex h-full w-full items-start gap-3 rounded-[20px] border p-4 text-start lg:flex-col lg:gap-2.5",
                  active ? "border-primary bg-card shadow-float lg:-translate-y-1.5" : "bg-card/60 hover:bg-card",
                )}
              >
                <span
                  className={cx(
                    "grid h-11 w-12 shrink-0 place-items-center rounded-[50%_50%_7px_7px/62%_62%_7px_7px] transition-colors",
                    active ? "bg-primary text-primary-foreground" : "bg-st-green-bg text-primary",
                  )}
                >
                  <Icon className="size-6" weight={active ? "fill" : "regular"} />
                </span>
                <span className="min-w-0">
                  <bdi className={cx("text-[13px] font-bold", active ? "text-primary" : "text-muted-foreground")}>{s.time}</bdi>
                  <span className="block text-[16.5px] font-extrabold text-ink">{s.who}</span>
                  <span className="mt-0.5 block text-[15px] font-bold text-foreground/85">{s.t}</span>
                  <span className="mt-1 block text-[14.5px] leading-6 text-muted-foreground">{s.d}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
