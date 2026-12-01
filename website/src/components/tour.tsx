"use client";

/** A tour of the real web app: one tab per part of the farm, each with a
 * full-screen capture from the demo farm, shown large enough to read. While it
 * is on screen it moves to the next tab by itself (a bar fills in the active
 * tab), and stops once the visitor picks a tab. */
import { useEffect, useRef, useState } from "react";

import type { Content } from "@/content";
import { withBase } from "@/base";

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");
const STEP_MS = 2000;

export function Tour({ c, lang }: { c: Content["tour"]; lang: "ar" | "en" }) {
  const [on, setOn] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = c.tabs.length;
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const [calm, setCalm] = useState(false); // prefers reduced motion
  const running = auto && inView && !calm;

  useEffect(() => setCalm(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  // Is the tour on screen?
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Next tab every few seconds while it runs.
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => {
      const k = (on + 1) % n;
      setOn(k);
      // keep the active tab visible in the scrolling strip on phones
      const el = tabs.current[k];
      const strip = el?.parentElement;
      if (el && strip && strip.scrollWidth > strip.clientWidth) {
        const a = el.getBoundingClientRect();
        const b = strip.getBoundingClientRect();
        strip.scrollBy({ left: a.left + a.width / 2 - (b.left + b.width / 2), behavior: "smooth" });
      }
    }, STEP_MS);
    return () => window.clearTimeout(id);
  }, [running, on, n]);

  const pick = (k: number) => {
    setAuto(false);
    setOn(k);
  };

  // Start loading every screen once the tour is close to the screen.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setNear(true);
        io.disconnect();
      }
    }, { rootMargin: "800px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Arrow keys move between tabs (left/right follow the reading direction).
  const onKey = (e: React.KeyboardEvent) => {
    const fwd = lang === "ar" ? "ArrowLeft" : "ArrowRight";
    const back = lang === "ar" ? "ArrowRight" : "ArrowLeft";
    let k = on;
    if (e.key === fwd) k = (on + 1) % n;
    else if (e.key === back) k = (on - 1 + n) % n;
    else return;
    e.preventDefault();
    pick(k);
    tabs.current[k]?.focus();
  };

  return (
    <div className="mt-10">
      <div role="tablist" aria-label={c.title} onKeyDown={onKey} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {c.tabs.map((t, i) => (
          <button
            key={t.key}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`tab-${t.key}`}
            aria-selected={on === i}
            aria-controls="tour-panel"
            tabIndex={on === i ? 0 : -1}
            onClick={() => pick(i)}
            className={cx(
              "relative shrink-0 overflow-hidden rounded-full border px-4 py-2 text-[15px] transition-colors",
              on === i ? "border-primary bg-primary font-bold text-primary-foreground shadow-soft" : "bg-card hover:border-primary hover:text-primary",
            )}
          >
            {t.t}
            {on === i && running && (
              <span
                key={on}
                aria-hidden
                className="lp-progress absolute inset-x-3 bottom-1 h-[3px] rounded-full bg-white/70"
                style={{ animationDuration: `${STEP_MS}ms` }}
              />
            )}
          </button>
        ))}
      </div>

      {/* One frame; every screen is stacked inside it and already loaded, so a tab switch is instant. */}
      <div
        ref={box}
        role="tabpanel"
        id="tour-panel"
        aria-labelledby={`tab-${c.tabs[on].key}`}
        className="mt-6"
      >
        <p className="mb-5 min-h-[4rem] max-w-[70ch] text-[17px] leading-8 text-muted-foreground sm:min-h-0">{c.tabs[on].d}</p>
        {/* As wide as fits under the tabs in one window (screens are 16:10), never wider than the page. */}
        <div className="mx-auto overflow-hidden rounded-[18px] border bg-card shadow-float" style={{ width: "min(100%, calc((100svh - 260px) * 1.6))" }}>
          <div className="flex h-9 items-center gap-1.5 border-b bg-muted/70 px-4" aria-hidden>
            <span className="size-3 rounded-full bg-st-red-fill/70" />
            <span className="size-3 rounded-full bg-st-yellow-fill/70" />
            <span className="size-3 rounded-full bg-st-green-fill/70" />
            <span className="mx-auto rounded-md bg-card px-12 py-0.5 text-[12px] text-muted-foreground">ghosn</span>
          </div>
          <div className="relative">
            {c.tabs.map((t, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={t.key}
                src={withBase(`/screens/${t.key}-${lang}.webp`)}
                alt={on === i ? t.t : ""}
                aria-hidden={on !== i}
                width={2400}
                height={1500}
                loading={i === 0 || near ? "eager" : "lazy"}
                decoding="async"
                className={cx("block h-auto w-full transition-opacity duration-150", on === i ? "relative opacity-100" : "absolute inset-0 opacity-0")}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
