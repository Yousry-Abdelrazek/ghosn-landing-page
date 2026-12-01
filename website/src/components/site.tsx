/** The whole one-page site, in either language. Plain server-rendered HTML. */
import {
  Basket,
  BugBeetle,
  ChartLineUp,
  Check,
  Drop,
  Package,
  ShieldCheck,
  Sparkle,
  Translate,
  UsersThree,
  WhatsappLogo,
  EnvelopeSimple,
  DeviceMobile,
} from "@phosphor-icons/react/dist/ssr";

import { AiChat } from "@/components/ai-chat";
import { DaySun } from "@/components/day-sun";
import { HeroField } from "@/components/hero-field";
import { Tour } from "@/components/tour";
import { content, type Lang } from "@/content";
import { withBase } from "@/base";
import { contact } from "@/site.config";

const FEATURE_ICONS = [ChartLineUp, Basket, Drop, Package, UsersThree, BugBeetle];
const FACT_ICONS = [Translate, DeviceMobile, ShieldCheck];

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

function Phone({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={cx("w-[min(34vw,230px)] rounded-[1.7rem] bg-[#1c2b20] p-[5px] shadow-float sm:rounded-[2.1rem] sm:p-[7px]", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={780} height={1688} loading="lazy" decoding="async" className="h-auto w-full rounded-[1.35rem] sm:rounded-[1.6rem]" />
    </div>
  );
}

type Side = { t: string; d: string; items: readonly string[] };

type System = { key: string; name: string; status: string; ready: boolean };

function ErpBox({ side, ours, systems }: { side: Side; ours?: boolean; systems?: readonly System[] }) {
  return (
    <div className={cx("rounded-[24px] border p-6 sm:p-7", ours ? "border-primary/40 bg-st-green-bg/60" : "bg-card")}>
      <p className={cx("text-[22px] font-extrabold", ours ? "text-ink" : "text-foreground")}>{side.t}</p>
      <p className="mt-1 text-[15.5px] text-muted-foreground">{side.d}</p>
      {ours && (
        <div className="mt-4 flex h-[92px] items-center justify-center rounded-xl border bg-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={withBase("/ghosn-logo3-320.webp")} alt="غُصن ERP" width={320} height={239} className="h-[76px] w-auto" />
        </div>
      )}
      {systems && (
        <ul className="mt-4 grid grid-cols-3 gap-2.5">
          {systems.map((s) => (
            <li key={s.key} className="flex flex-col items-center gap-2 rounded-xl border bg-card px-2 py-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={withBase(`/logos/${s.key}.svg`)} alt={s.name} width={96} height={32} className="h-7 w-auto max-w-[88%] object-contain sm:h-8" />
              <span className={cx("rounded-full px-2 py-0.5 text-[12px] font-bold", s.ready ? "bg-st-green-bg text-st-green" : "bg-muted text-muted-foreground")}>{s.status}</span>
            </li>
          ))}
        </ul>
      )}
      <ul className="mt-5 grid grid-cols-2 gap-2.5">
        {side.items.map((x) => (
          <li key={x} className={cx("rounded-xl px-3 py-2.5 text-[15.5px] font-medium", ours ? "bg-card text-ink" : "bg-muted")}>{x}</li>
        ))}
      </ul>
    </div>
  );
}

/** One kind of data crossing between the two systems; "in" comes to Ghosn. */
function Flow({ label, dir }: { label: string; dir: "in" | "out" }) {
  return (
    <div className="flex flex-col items-center gap-1.5 text-center">
      <span className="text-[14.5px] font-bold text-ink">{label}</span>
      <span className={cx("lp-flow relative h-2 w-full overflow-hidden rounded-full bg-st-green-bg", dir === "in" ? "lp-flow-in" : "lp-flow-out")} aria-hidden />
    </div>
  );
}

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="max-w-[22ch] text-[2rem] [text-wrap:balance] font-extrabold leading-[1.25] text-ink sm:text-[2.6rem]">{children}</h2>;
}

function Lead({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 max-w-[54ch] text-[17.5px] leading-8 text-muted-foreground sm:text-[18.5px]">{children}</p>;
}

function Ticks({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-7 space-y-3.5">
      {items.map((p) => (
        <li key={p} className="flex items-center gap-3 text-[17px]">
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-st-green-bg text-primary">
            <Check className="size-4" weight="bold" aria-hidden />
          </span>
          {p}
        </li>
      ))}
    </ul>
  );
}

export function Site({ lang }: { lang: Lang }) {
  const c = content[lang];
  const hasContact = Boolean(contact.email || contact.whatsapp);
  const nav: [string, string][] = [
    ["#tour", c.nav.tour],
    ["#how", c.nav.how],
    ["#phone", c.nav.phone],
    ["#ai", c.nav.ai],
    ["#plans", c.nav.plans],
  ];

  return (
    <div className="min-h-screen [&_section]:scroll-mt-20">
      {/* ---------- header ---------- */}
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
          <a href={withBase(lang === "ar" ? "/" : "/en/")} className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={withBase("/ghosn-logo3-320.webp")} alt="غُصن ERP" width={84} height={63} className="h-auto w-[84px]" />
          </a>
          <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex">
            {nav.map(([href, label]) => (
              <a key={href} href={href} className="rounded-full px-3 py-1.5 text-[15.5px] text-muted-foreground transition-colors hover:text-foreground">
                {label}
              </a>
            ))}
          </nav>
          <div className="ms-auto flex items-center gap-2 lg:ms-0">
            <a href={withBase(c.nav.otherHref)} hrefLang={lang === "ar" ? "en" : "ar"} className="rounded-full px-3 py-1.5 text-[15px] text-muted-foreground hover:text-foreground">
              {c.nav.otherLang}
            </a>
            <a href="#contact" className="rounded-full bg-primary px-4 py-2 text-[15px] font-bold text-primary-foreground shadow-soft transition-colors hover:bg-primary/90">
              {c.nav.demo}
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* ---------- hero ---------- */}
        <section>
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-10 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:pb-28 lg:pt-20">
            <div>
              <h1 className="text-[3rem] font-extrabold leading-[1.15] text-ink [text-wrap:balance] sm:text-[4.2rem]">{c.hero.title}</h1>
              <p className="mt-6 max-w-[46ch] text-[18.5px] leading-[1.9] text-muted-foreground sm:text-[20px]">{c.hero.lead}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#contact" className="inline-flex h-[52px] items-center rounded-full bg-primary px-7 text-[17px] font-bold text-primary-foreground shadow-float transition-colors hover:bg-primary/90">
                  {c.hero.demo}
                </a>
                <a href="#tour" className="inline-flex h-[52px] items-center rounded-full border bg-card px-7 text-[17px] font-medium text-ink transition-colors hover:border-primary">
                  {c.hero.tour}
                </a>
              </div>
              <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2.5 text-[15.5px] text-muted-foreground">
                {c.hero.facts.map((f, i) => {
                  const Icon = FACT_ICONS[i];
                  return (
                    <li key={f} className="flex items-center gap-2">
                      <Icon className="size-5 text-primary" aria-hidden />
                      {f}
                    </li>
                  );
                })}
              </ul>
            </div>

            <HeroField c={c.hero} lang={lang} />
          </div>
        </section>

        {/* ---------- what it covers ---------- */}
        <section id="features" className="border-t bg-card">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
            <H2>{c.features.title}</H2>
            <Lead>{c.features.lead}</Lead>
            <div className="mt-14">
              <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
                {c.features.items.map((g, i) => {
                  const Icon = FEATURE_ICONS[i];
                  return (
                    <div key={g.t}>
                      <dt className="flex items-center gap-3">
                        <span className="grid h-10 w-11 shrink-0 place-items-center rounded-[50%_50%_7px_7px/62%_62%_7px_7px] bg-st-green-bg text-primary">
                          <Icon className="size-[22px]" aria-hidden />
                        </span>
                        <span className="text-[18px] font-bold text-ink">{g.t}</span>
                      </dt>
                      <dd className="mt-2.5 text-[16px] leading-7 text-muted-foreground">{g.d}</dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>
        </section>

        {/* ---------- tour of the real app ---------- */}
        <section id="tour" className="border-t">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
            <H2>{c.tour.title}</H2>
            <Lead>{c.tour.lead}</Lead>
            <Tour c={c.tour} lang={lang} />
          </div>
        </section>

        {/* ---------- how it works ---------- */}
        <section id="how" className="border-t bg-card">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
            <H2>{c.how.title}</H2>
            <Lead>{c.how.lead}</Lead>
            <DaySun c={c.how} lang={lang} />
          </div>
        </section>

        {/* ---------- phone ---------- */}
        <section id="phone" className="border-y bg-brand-soft">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-24 [&>*]:min-w-0">
            <div>
              <H2>{c.phone.title}</H2>
              <Lead>{c.phone.lead}</Lead>
              <Ticks items={c.phone.points} />
            </div>
            <div className="flex items-end justify-center pb-6">
              <Phone src={withBase("/shots/phone-protection.webp")} alt={c.phone.alts[1]} className="translate-y-6 -rotate-6 ltr:rotate-6" />
              <Phone src={withBase("/shots/phone-farm.webp")} alt={c.phone.alts[0]} className="relative z-10 -mx-5 sm:-mx-8" />
              <Phone src={withBase("/shots/phone-home.webp")} alt={c.phone.alts[2]} className="translate-y-6 rotate-6 ltr:-rotate-6" />
            </div>
          </div>
        </section>

        {/* ---------- Ghosn AI ---------- */}
        <section id="ai" className="bg-card">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
            <div>
              <H2>
                <span className="inline-flex items-center gap-3">
                  <Sparkle className="size-9 text-primary" weight="fill" aria-hidden />
                  {c.ai.title}
                </span>
              </H2>
              <Lead>{c.ai.lead}</Lead>
              <Ticks items={c.ai.points} />
            </div>
            <AiChat c={c.ai} />
          </div>
        </section>

        {/* ---------- next to the ERP, not instead of it ---------- */}
        <section id="erp" className="border-t">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
            <H2>{c.erp.title}</H2>
            <Lead>{c.erp.lead}</Lead>
            <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
              <ErpBox side={c.erp.ours} ours />
              {/* what travels between them */}
              <div className="flex flex-col justify-center gap-3 py-2 lg:w-60">
                <Flow label={c.erp.toUs} dir="in" />
                <Flow label={c.erp.toThem} dir="out" />
              </div>
              <ErpBox side={c.erp.theirs} systems={c.erp.systems} />
            </div>
          </div>
        </section>

        {/* ---------- plans ---------- */}
        <section id="plans" className="border-t bg-card">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
            <H2>{c.plans.title}</H2>
            <Lead>{c.plans.lead}</Lead>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {c.plans.items.map((p) => (
                <div key={p.t} className="flex flex-col rounded-[2rem_2rem_1.25rem_1.25rem] border bg-card p-7 shadow-soft">
                  {/* one tunnel per site the plan allows */}
                  <div className="lp-plan-tunnels" aria-hidden>
                    {Array.from({ length: p.tunnels }, (_, k) => (
                      <span key={k} />
                    ))}
                  </div>
                  <h3 className="mt-5 text-[24px] font-extrabold text-ink">{p.t}</h3>
                  <p className="text-[16px] text-muted-foreground">{p.d}</p>
                  <ul className="mt-5 flex-1 space-y-3">
                    {p.f.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-[16.5px]">
                        <Check className="size-[18px] shrink-0 text-primary" weight="bold" aria-hidden />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a href="#contact" className="mt-7 inline-flex h-12 items-center justify-center rounded-full border text-[16px] font-bold text-ink transition-colors hover:border-primary hover:text-primary">
                    {c.plans.cta}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- contact ---------- */}
        <section id="contact" className="border-t px-4 pb-20 pt-20 sm:px-6">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-primary px-6 py-14 text-white shadow-float sm:px-12 md:py-16">
            <div className="relative z-10 max-w-[44ch]">
              <h2 className="text-[2.1rem] font-extrabold leading-tight sm:text-[2.6rem]">{c.contact.title}</h2>
              <p className="mt-4 text-[18px] leading-8 text-white/85">{c.contact.lead}</p>
              {hasContact && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {contact.whatsapp && (
                    <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-[52px] items-center gap-2 rounded-full bg-white px-6 text-[17px] font-bold text-ink hover:bg-white/90">
                      <WhatsappLogo className="size-5" weight="fill" aria-hidden /> {c.contact.whatsapp}
                    </a>
                  )}
                  {contact.email && (
                    <a href={`mailto:${contact.email}`} className="inline-flex h-[52px] items-center gap-2 rounded-full border border-white/60 px-6 text-[17px] font-bold text-white hover:bg-white/10">
                      <EnvelopeSimple className="size-5" aria-hidden /> {c.contact.email}
                    </a>
                  )}
                </div>
              )}
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={withBase("/ghosn-ai.webp")} alt="" width={360} height={485} className="pointer-events-none absolute -bottom-6 end-8 hidden h-auto w-[190px] drop-shadow-xl md:block" />
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-[15px] text-muted-foreground sm:px-6">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={withBase("/ghosn-logo3-320.webp")} alt="" width={64} height={48} className="h-auto w-[64px]" />
            <span>{c.footer}</span>
          </div>
          <bdi>© {new Date().getFullYear()}</bdi>
        </div>
      </footer>
    </div>
  );
}
