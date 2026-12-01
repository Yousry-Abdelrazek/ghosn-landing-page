"use client";

/** Ask Ghosn: tap a question and the answer types itself out. The answers are
 * real ones from the demo farm's data. */
import { Fragment, useEffect, useRef, useState } from "react";

import type { Content } from "@/content";
import { withBase } from "@/base";

type Ai = Content["ai"];
const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

function Bold({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((p, i) =>
        p.startsWith("**") ? (
          <strong key={i} className="whitespace-nowrap font-bold text-ink [unicode-bidi:isolate]">{p.slice(2, -2)}</strong>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

export function AiChat({ c }: { c: Ai }) {
  const [picked, setPicked] = useState(0);
  const [shown, setShown] = useState<number>(() => c.ask[0].a.length); // characters typed
  const [thinking, setThinking] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const ask = (i: number) => {
    if (thinking || (i === picked && shown >= c.ask[i].a.length)) return;
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    setPicked(i);
    const full = c.ask[i].a.length;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(full);
      return;
    }
    setShown(0);
    setThinking(true);
    timers.current.push(
      window.setTimeout(() => {
        setThinking(false);
        let n = 0;
        const tick = () => {
          n = Math.min(full, n + 3);
          setShown(n);
          if (n < full) timers.current.push(window.setTimeout(tick, 22));
        };
        tick();
      }, 900),
    );
  };

  const answer = c.ask[picked].a;
  const done = shown >= answer.length;

  return (
    <figure className="relative mt-16 rounded-[28px] border bg-card p-5 pt-8 shadow-float sm:p-8 lg:mt-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={withBase("/ghosn-ai.webp")} alt="" width={360} height={485} className={cx("pointer-events-none absolute -top-24 start-6 h-auto w-[104px] drop-shadow-lg", (thinking || !done) && "lp-bob-fast")} />
      <div className="flex justify-end">
        <p key={picked} className="lp-line max-w-[85%] rounded-2xl rounded-se-sm bg-primary px-4 py-3 text-[16.5px] leading-7 text-primary-foreground">{c.ask[picked].q}</p>
      </div>
      <div className="mt-4 flex min-h-[7.5rem] items-start gap-3" aria-live="polite">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={withBase("/ghosn-ai-head.webp")} alt="" width={96} height={96} className="size-11 shrink-0 rounded-full bg-st-green-bg object-cover" />
        <p className="rounded-2xl rounded-ss-sm bg-muted px-4 py-3 text-[16.5px] leading-8">
          {thinking ? (
            <span className="flex items-center gap-2 text-[14.5px] text-muted-foreground">
              {c.typing}
              <span className="flex gap-1" aria-hidden>
                {[0, 1, 2].map((d) => (
                  <span key={d} className="lp-dot size-1.5 rounded-full bg-primary/60" style={{ animationDelay: `${d * 150}ms` }} />
                ))}
              </span>
            </span>
          ) : done ? (
            <Bold text={answer} />
          ) : (
            answer.slice(0, shown).replace(/\*\*/g, "")
          )}
        </p>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {c.ask.map((x, i) => (
          <button
            key={x.q}
            type="button"
            onClick={() => ask(i)}
            aria-pressed={picked === i}
            className={cx(
              "rounded-full border px-3.5 py-2 text-[14.5px] transition-colors",
              picked === i ? "border-primary bg-st-green-bg text-ink" : "bg-background hover:border-primary hover:text-primary",
            )}
          >
            {x.q}
          </button>
        ))}
      </div>
      <figcaption className="mt-4 text-[13px] text-muted-foreground">{c.note}</figcaption>
    </figure>
  );
}
