"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

const BRAND = "LeadSignal"; // working name, change anytime

/* ============ helpers ============ */

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
}

function Icon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const p = {
    className,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24",
  };
  switch (name) {
    case "zap":
      return <svg {...p}><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" /></svg>;
    case "shield":
      return <svg {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>;
    case "target":
      return <svg {...p}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></svg>;
    case "send":
      return <svg {...p}><path d="m22 2-7 20-4-9-9-4 20-7z" /><path d="M22 2 11 13" /></svg>;
    case "chart":
      return <svg {...p}><path d="M3 3v18h18" /><path d="m7 14 4-4 4 4 5-6" /></svg>;
    case "search":
      return <svg {...p}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>;
    case "check":
      return <svg {...p}><path d="M20 6 9 17l-5-5" /></svg>;
    case "x":
      return <svg {...p}><path d="M18 6 6 18M6 6l12 12" /></svg>;
    case "menu":
      return <svg {...p}><path d="M4 6h16M4 12h16M4 18h16" /></svg>;
    default:
      return null;
  }
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-neutral-600 shadow-sm">
      <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
      {children}
    </span>
  );
}

/* ============ data ============ */

type Lead = { company: string; score: number; why: string; proof: string };

const NICHES: { id: string; label: string; leads: Lead[] }[] = [
  {
    id: "saas",
    label: "SaaS hiring first marketer",
    leads: [
      { company: "Northwind Analytics", score: 92, why: "Posted a 'Founding Marketer' role 3 days ago. No marketing team yet.", proof: "hn-who-is-hiring/thread" },
      { company: "Pixelforge", score: 87, why: "Hiring 'Head of Growth'. First non-engineering hire on the team page.", proof: "remotive.com/job/growth" },
      { company: "Cloudloop", score: 81, why: "Open 'Marketing Manager' role listed for 3+ weeks.", proof: "arbeitnow.com/job/marketing" },
    ],
  },
  {
    id: "clinic",
    label: "Clinics with a slow website",
    leads: [
      { company: "BrightSmile Dental", score: 90, why: "Mobile PageSpeed score 28 and no online booking form.", proof: "pagespeed.web.dev/report" },
      { company: "CityCare Clinic", score: 84, why: "Site takes 7s to load on mobile. Contact only by phone.", proof: "pagespeed.web.dev/report" },
      { company: "Verde Physio", score: 78, why: "Outdated site, no HTTPS redirect, no booking page.", proof: "site-check/report" },
    ],
  },
  {
    id: "agency",
    label: "Agencies hiring sales",
    leads: [
      { company: "Orbit Creative", score: 88, why: "Hiring a 'Business Development Lead'. Relies on referrals today.", proof: "remotive.com/job/bizdev" },
      { company: "Studio Lumen", score: 82, why: "Posted a 'Sales Executive' role twice in 60 days.", proof: "hn-who-is-hiring/thread" },
      { company: "Tandem Digital", score: 76, why: "New 'Outbound Specialist' role. No sales page on website.", proof: "arbeitnow.com/job/outbound" },
    ],
  },
];

const GRADIENTS = [
  "from-indigo-500 to-violet-500",
  "from-emerald-500 to-teal-500",
  "from-amber-500 to-orange-500",
  "from-sky-500 to-blue-600",
];

function Avatar({ name, i = 0, size = "h-9 w-9" }: { name: string; i?: number; size?: string }) {
  return (
    <span
      className={`grid ${size} shrink-0 place-items-center rounded-lg bg-gradient-to-br ${GRADIENTS[i % GRADIENTS.length]} text-xs font-bold text-white`}
    >
      {name.slice(0, 1)}
    </span>
  );
}

/* ============ navbar ============ */

const LINKS = [
  ["How it works", "/#how"],
  ["Preview", "/#preview"],
  ["Features", "/#features"],
  ["Pricing", "/#pricing"],
  ["FAQ", "/#faq"],
];

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-neutral-950 text-sm text-white">L</span>
          {BRAND}
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-neutral-600 lg:flex">
          {LINKS.map(([t, h]) => (
            <a key={t} href={h} className="transition hover:text-neutral-950">{t}</a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/login" className="rounded-lg px-4 py-2 text-sm font-semibold text-neutral-800 transition hover:bg-neutral-100">
            Log in
          </Link>
          <Link
            href="/login"
            className="rounded-lg bg-neutral-950 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-neutral-800"
          >
            Sign up free
          </Link>
        </div>

        <button
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-neutral-200 lg:hidden"
        >
          <Icon name={open ? "x" : "menu"} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-neutral-200 bg-white lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {LINKS.map(([t, h]) => (
                <a key={t} href={h} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm font-medium text-neutral-700 hover:bg-neutral-100">
                  {t}
                </a>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Link href="/login" className="rounded-lg border border-neutral-300 py-3 text-center text-sm font-semibold">Log in</Link>
                <Link href="/login" className="rounded-lg bg-neutral-950 py-3 text-center text-sm font-semibold text-white">Sign up free</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ============ hero + product mockup ============ */

function DashboardMockup() {
  const rows = [
    { c: "Northwind Analytics", w: "Hiring Founding Marketer", s: 92 },
    { c: "Pixelforge", w: "Hiring Head of Growth", s: 87 },
    { c: "Cloudloop", w: "Open Marketing Manager role", s: 81 },
    { c: "Orbit Creative", w: "Hiring BizDev Lead", s: 76 },
  ];
  const cols = [
    ["Contacted", 8],
    ["Replied", 4],
    ["Call booked", 2],
    ["Won", 1],
  ] as const;

  return (
    <div className="relative mx-auto mt-16 max-w-5xl px-2 sm:px-0">
      <div className="glow absolute -top-10 left-1/2 h-72 w-[80%] -translate-x-1/2" />

      <div className="card relative overflow-hidden rounded-2xl">
        {/* window bar */}
        <div className="flex items-center gap-2 border-b border-neutral-200 bg-neutral-50 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
          <span className="ml-3 hidden rounded-md bg-white px-3 py-1 text-[11px] text-neutral-400 sm:block">
            app.leadsignal.com/dashboard
          </span>
        </div>

        <div className="grid md:grid-cols-[180px_1fr]">
          {/* sidebar */}
          <div className="hidden border-r border-neutral-200 bg-neutral-50/60 p-4 text-sm md:block">
            {["Today", "Buyer signals", "Pipeline", "Insights"].map((t, i) => (
              <div key={t} className={`mb-1 rounded-lg px-3 py-2 ${i === 1 ? "bg-neutral-950 font-medium text-white" : "text-neutral-500"}`}>
                {t}
              </div>
            ))}
          </div>

          {/* main */}
          <div className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-neutral-400">Today&apos;s best opportunities</p>
                <p className="text-lg font-bold">20 qualified leads</p>
              </div>
              <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Live
              </span>
            </div>

            <div className="mt-4 space-y-2">
              {rows.map((r, i) => (
                <motion.div
                  key={r.c}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.12 }}
                  className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white p-3"
                >
                  <Avatar name={r.c} i={i} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{r.c}</p>
                    <p className="truncate text-xs text-neutral-500">{r.w}</p>
                  </div>
                  <div className="hidden w-24 sm:block">
                    <div className="h-1.5 overflow-hidden rounded-full bg-neutral-100">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${r.s}%` }}
                        transition={{ delay: 0.9 + i * 0.12, duration: 0.8 }}
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                      />
                    </div>
                  </div>
                  <span className="rounded-md bg-neutral-950 px-2 py-1 text-xs font-bold text-white">{r.s}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-4 gap-2">
              {cols.map(([t, n]) => (
                <div key={t} className="rounded-xl border border-neutral-200 bg-neutral-50 p-3">
                  <p className="text-[10px] font-medium text-neutral-500 sm:text-xs">{t}</p>
                  <p className="mt-1 text-lg font-bold">{n}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* floating chips */}
      <div className="float absolute -left-1 top-24 hidden rounded-xl border border-neutral-200 bg-white p-3 shadow-xl lg:block">
        <p className="text-[11px] font-semibold text-emerald-600">New signal</p>
        <p className="text-xs font-semibold">Hiring first marketer</p>
      </div>
      <div className="float-slow absolute -right-1 bottom-20 hidden rounded-xl border border-neutral-200 bg-white p-3 shadow-xl lg:block">
        <p className="text-[11px] font-semibold text-indigo-600">Message ready</p>
        <p className="text-xs font-semibold">Written from the real signal</p>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-dots bg-dots-fade pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-16 text-center sm:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-xs font-semibold text-neutral-700 shadow-sm"
        >
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Buyer-intent leads, not contact lists
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mx-auto max-w-4xl text-5xl font-extrabold leading-[1.05] tracking-tight text-neutral-950 sm:text-7xl"
        >
          Stop chasing cold leads.
          <br />
          Find clients who are <span className="text-gradient">ready to buy.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-xl"
        >
          Tell us what you sell. In <b className="text-neutral-950">5 minutes</b> you get{" "}
          <b className="text-neutral-950">20 qualified leads</b>, each with proof of why they need
          you now and a message ready to send.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Link
            href="/login"
            className="w-full rounded-xl bg-neutral-950 px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-neutral-900/20 transition hover:-translate-y-0.5 hover:bg-neutral-800 sm:w-auto"
          >
            Get my 20 free leads
          </Link>
          <a
            href="#preview"
            className="w-full rounded-xl border border-neutral-300 bg-white px-7 py-4 text-sm font-semibold text-neutral-900 transition hover:border-neutral-400 hover:bg-neutral-50 sm:w-auto"
          >
            See a live preview
          </a>
        </motion.div>

        <p className="mt-5 text-xs text-neutral-500">
          No credit card. Public data only. Every lead has a proof link.
        </p>

        <DashboardMockup />
      </div>
    </section>
  );
}

/* ============ sources strip + stats ============ */

function Sources() {
  const names = ["Hacker News", "Remotive", "Arbeitnow", "Google PageSpeed", "Company websites", "Public job boards"];
  const row = [...names, ...names];
  return (
    <section className="border-y border-neutral-200 bg-neutral-50 py-6">
      <p className="mb-4 text-center text-xs font-semibold uppercase tracking-widest text-neutral-400">
        Signals collected from public sources and official APIs
      </p>
      <div className="overflow-hidden">
        <div className="marquee flex w-max gap-12 whitespace-nowrap pr-12">
          {row.map((n, i) => (
            <span key={i} className="text-lg font-bold text-neutral-400">{n}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const s = [
    ["20", "free qualified leads"],
    ["5 min", "to your first lead"],
    ["100%", "leads with a proof link"],
    ["0", "scraped emails"],
  ];
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {s.map(([n, l], i) => (
          <Reveal key={l} delay={i * 0.07}>
            <div className="card rounded-2xl p-6 text-center">
              <p className="text-4xl font-extrabold tracking-tight sm:text-5xl">{n}</p>
              <p className="mt-2 text-sm font-medium text-neutral-500">{l}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ============ compare ============ */

function Compare() {
  const old = ["Contacts with no reason to buy", "Generic copy-paste emails", "Ignored by most prospects", "No idea what to do next"];
  const now = ["A visible reason to buy, with proof", "Messages written from the real signal", "Relevant, timely outreach", "Pipeline and reminders built in"];
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <Reveal className="mx-auto max-w-2xl text-center">
        <SectionLabel>The difference</SectionLabel>
        <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Lead lists give contacts. <span className="text-gradient">We give a reason.</span>
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-2xl border border-neutral-200 bg-neutral-50 p-7">
            <p className="text-sm font-bold uppercase tracking-wider text-neutral-400">Typical lead lists</p>
            <ul className="mt-5 space-y-3">
              {old.map((t) => (
                <li key={t} className="flex items-center gap-3 text-neutral-500">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-neutral-200 text-neutral-500"><Icon name="x" className="h-3.5 w-3.5" /></span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative h-full overflow-hidden rounded-2xl bg-neutral-950 p-7 text-white">
            <div className="bg-dots-light pointer-events-none absolute inset-0 opacity-60" />
            <div className="relative">
              <p className="text-sm font-bold uppercase tracking-wider text-indigo-300">{BRAND}</p>
              <ul className="mt-5 space-y-3">
                {now.map((t) => (
                  <li key={t} className="flex items-center gap-3 font-medium">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-500 text-white"><Icon name="check" className="h-3.5 w-3.5" /></span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============ how it works ============ */

function How() {
  const steps = [
    { n: "01", i: "target", t: "Tell us what you sell", d: "Four quick questions: your offer, ideal industry, location and price range." },
    { n: "02", i: "search", t: "We find the signal", d: "We scan public hiring boards and website checks for companies with a visible reason to buy." },
    { n: "03", i: "send", t: "Send and track", d: "Review the proof, edit the AI-drafted message, send it, and move the deal across your pipeline." },
  ];
  return (
    <section id="how" className="mx-auto max-w-6xl px-5 py-20">
      <Reveal className="mx-auto max-w-2xl text-center">
        <SectionLabel>How it works</SectionLabel>
        <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
          From &quot;who do I contact?&quot; to a sent message in minutes.
        </h2>
      </Reveal>
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.1}>
            <div className="card group h-full rounded-2xl p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-indigo-500/10">
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-neutral-950 text-white transition group-hover:bg-indigo-600">
                  <Icon name={s.i} />
                </span>
                <span className="text-4xl font-extrabold text-neutral-200">{s.n}</span>
              </div>
              <h3 className="mt-6 text-xl font-bold">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{s.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ============ interactive preview ============ */

function Preview() {
  const [active, setActive] = useState(NICHES[0].id);
  const niche = NICHES.find((n) => n.id === active)!;

  return (
    <section id="preview" className="relative overflow-hidden border-y border-neutral-200 bg-neutral-50">
      <div className="bg-dots pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-6xl px-5 py-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionLabel>Live preview</SectionLabel>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Pick a niche. See what a qualified lead looks like.
          </h2>
          <p className="mt-3 text-sm text-neutral-500">
            Sample data for illustration. Real leads link to real public sources.
          </p>
        </Reveal>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {NICHES.map((n) => (
            <button
              key={n.id}
              onClick={() => setActive(n.id)}
              className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                active === n.id
                  ? "border-neutral-950 bg-neutral-950 text-white shadow-lg"
                  : "border-neutral-300 bg-white text-neutral-700 hover:border-neutral-500"
              }`}
            >
              {n.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <>
            {niche.leads.map((l, i) => (
              <motion.div
                key={niche.id + l.company}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.07 }}
                className="card rounded-2xl p-6"
              >
                <div className="flex items-center gap-3">
                  <Avatar name={l.company} i={i} size="h-11 w-11" />
                  <h3 className="flex-1 font-bold leading-tight">{l.company}</h3>
                  <span className="rounded-lg bg-neutral-950 px-2.5 py-1 text-sm font-bold text-white">{l.score}</span>
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-indigo-600">Why now</p>
                <p className="mt-1 text-sm font-medium leading-relaxed text-neutral-800">{l.why}</p>
                <div className="mt-5 flex items-center gap-2 rounded-lg border border-dashed border-neutral-300 bg-neutral-50 px-3 py-2 text-xs text-neutral-600">
                  <Icon name="check" className="h-3.5 w-3.5 text-emerald-600" />
                  Proof: {l.proof}
                </div>
              </motion.div>
            ))}
          </>
        </div>
      </div>
    </section>
  );
}

/* ============ features (bento) ============ */

function Features() {
  const items = [
    { i: "zap", t: "Buyer signals", d: "A live feed of companies with a visible reason to buy: hiring, website problems and more.", span: "lg:col-span-2" },
    { i: "target", t: "Fit score", d: "Every prospect gets a 0-100 score and a one-line reason why now, with the evidence link.", span: "" },
    { i: "send", t: "AI outreach", d: "Messages drafted from the real signal, so they read as relevant, not generic.", span: "" },
    { i: "chart", t: "Pipeline board", d: "Contacted, Replied, Call booked, Won. Nothing falls through the cracks.", span: "lg:col-span-2" },
    { i: "check", t: "No proof, no lead", d: "Every lead must have at least one real proof link. No scraped junk.", span: "" },
    { i: "shield", t: "Public data only", d: "Official APIs and public sources, built with GDPR and CAN-SPAM in mind.", span: "lg:col-span-2" },
  ];
  return (
    <section id="features" className="mx-auto max-w-6xl px-5 py-20">
      <Reveal className="mx-auto max-w-2xl text-center">
        <SectionLabel>Features</SectionLabel>
        <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Proof of need, plus the <span className="text-gradient">steps to close.</span>
        </h2>
      </Reveal>
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((f, i) => (
          <Reveal key={f.t} delay={(i % 3) * 0.08} className={f.span}>
            <div className="card h-full rounded-2xl p-7 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/10">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
                <Icon name={f.i} />
              </span>
              <h3 className="mt-5 text-xl font-bold">{f.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{f.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ============ pricing ============ */

function Pricing() {
  const plans = [
    { n: "Starter", p: "$29", d: "1 user, basic signals", f: ["20 leads to start", "Fit score", "Message drafts"], hl: false },
    { n: "Growth", p: "$79", d: "AI outreach, full pipeline", f: ["Everything in Starter", "AI outreach", "Full pipeline board"], hl: true },
    { n: "Team", p: "$199", d: "5 users, insights, forecast", f: ["Everything in Growth", "5 users", "Insights and forecast"], hl: false },
  ];
  return (
    <section id="pricing" className="relative border-t border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionLabel>Pricing</SectionLabel>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">Start free. Pay when it works.</h2>
          <p className="mt-3 text-sm text-neutral-500">Draft pricing, to be validated with real users.</p>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.08}>
              <div
                className={`relative h-full overflow-hidden rounded-2xl p-7 ${
                  p.hl ? "bg-neutral-950 text-white shadow-2xl shadow-indigo-500/20 md:-translate-y-3" : "card"
                }`}
              >
                {p.hl && <div className="bg-dots-light pointer-events-none absolute inset-0 opacity-50" />}
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold">{p.n}</h3>
                    {p.hl && <span className="rounded-full bg-indigo-500 px-2.5 py-1 text-[11px] font-bold">Most popular</span>}
                  </div>
                  <p className="mt-5 text-5xl font-extrabold tracking-tight">
                    {p.p}
                    <span className={`text-sm font-medium ${p.hl ? "text-neutral-400" : "text-neutral-500"}`}>/mo</span>
                  </p>
                  <p className={`mt-2 text-sm ${p.hl ? "text-neutral-300" : "text-neutral-600"}`}>{p.d}</p>
                  <ul className="mt-6 space-y-3 text-sm font-medium">
                    {p.f.map((x) => (
                      <li key={x} className="flex items-center gap-2.5">
                        <Icon name="check" className={`h-4 w-4 ${p.hl ? "text-emerald-400" : "text-emerald-600"}`} />
                        {x}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/login"
                    className={`mt-8 block rounded-xl py-3 text-center text-sm font-semibold transition ${
                      p.hl ? "bg-white text-neutral-950 hover:bg-neutral-200" : "bg-neutral-950 text-white hover:bg-neutral-800"
                    }`}
                  >
                    Start with 20 free leads
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ FAQ ============ */

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const items = [
    ["What counts as a qualified lead?", "A company with at least one real, public proof of need, like an open job role or a website problem. No proof, no lead."],
    ["Where does the data come from?", "Public sources and official APIs only, such as Hacker News hiring threads, Remotive, Arbeitnow and Google PageSpeed. We do not scrape private data or buy email lists."],
    ["Are the 20 leads really free?", "Yes. Sign up, answer four questions, and get 20 qualified leads. No credit card needed."],
    ["Do you send the emails for me?", "In the first version you copy the message or open it in Gmail or WhatsApp with the text prefilled, then track the result on your board."],
    ["Is it legal to contact these companies?", "We use public business information and add an unsubscribe line to messages. You are still responsible for following the rules in your country, such as GDPR and CAN-SPAM."],
  ];
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-20">
      <Reveal className="text-center">
        <SectionLabel>FAQ</SectionLabel>
        <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">Questions, answered.</h2>
      </Reveal>
      <div className="mt-10 space-y-3">
        {items.map(([q, a], i) => (
          <Reveal key={q} delay={i * 0.05}>
            <div className="card overflow-hidden rounded-2xl">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold"
              >
                {q}
                <span className={`text-2xl font-light transition ${open === i ? "rotate-45" : ""}`}>+</span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-sm leading-relaxed text-neutral-600">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ============ final CTA + waitlist ============ */

function CTA() {
  const [email, setEmail] = useState("");
  const [niche, setNiche] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, niche }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Failed");
      setState("done");
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  return (
    <section id="waitlist" className="px-5 pb-20">
      <Reveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-neutral-950 px-6 py-16 text-center text-white sm:px-12 sm:py-20">
          <div className="bg-dots-light pointer-events-none absolute inset-0 opacity-60" />
          <div className="glow pointer-events-none absolute -top-24 left-1/2 h-72 w-[70%] -translate-x-1/2 opacity-70" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">
              Your next client is already <span className="text-indigo-300">looking for you.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-neutral-300">
              Join early access and get your 20 qualified leads. Tell us who you sell to and we start there.
            </p>

            {state === "done" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mx-auto mt-8 max-w-md rounded-2xl border border-white/15 bg-white/10 p-5 text-sm"
              >
                You are on the list. We will email you when your leads are ready.
              </motion.div>
            ) : (
              <form onSubmit={submit} className="mx-auto mt-8 flex max-w-xl flex-col gap-3">
                <input
                  type="text"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  placeholder="What do you sell? (e.g. marketing services)"
                  className="rounded-xl border border-white/15 bg-white/10 px-4 py-3.5 text-sm text-white placeholder:text-neutral-400 outline-none transition focus:border-white"
                />
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="flex-1 rounded-xl border border-white/15 bg-white/10 px-4 py-3.5 text-sm text-white placeholder:text-neutral-400 outline-none transition focus:border-white"
                  />
                  <button
                    type="submit"
                    disabled={state === "loading"}
                    className="rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-200 disabled:opacity-60"
                  >
                    {state === "loading" ? "Joining..." : "Join early access"}
                  </button>
                </div>
                {state === "error" && <p className="text-sm text-red-300">{msg}</p>}
              </form>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ============ footer ============ */

function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-neutral-950 text-sm text-white">L</span>
              {BRAND}
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-neutral-500">
              A sales dashboard that shows who is ready to buy, why now, and helps you close the deal.
            </p>
          </div>
          <div>
            <p className="text-sm font-bold">Product</p>
            <ul className="mt-4 space-y-2 text-sm text-neutral-500">
              <li><a href="/#how" className="hover:text-neutral-950">How it works</a></li>
              <li><a href="/#features" className="hover:text-neutral-950">Features</a></li>
              <li><a href="/#pricing" className="hover:text-neutral-950">Pricing</a></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-bold">Account</p>
            <ul className="mt-4 space-y-2 text-sm text-neutral-500">
              <li><Link href="/login" className="hover:text-neutral-950">Log in</Link></li>
              <li><Link href="/login" className="hover:text-neutral-950">Sign up free</Link></li>
              <li><a href="/#faq" className="hover:text-neutral-950">FAQ</a></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-bold">Our promise</p>
            <ul className="mt-4 space-y-2 text-sm text-neutral-500">
              <li>Public data only</li>
              <li>No scraped emails</li>
              <li>No proof, no lead</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-neutral-200 pt-6 text-xs text-neutral-500 sm:flex-row">
          <p>© 2026 {BRAND}. A Greek Root AI product.</p>
          <p>Built with public data and official APIs.</p>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Sources />
      <Stats />
      <Compare />
      <How />
      <Preview />
      <Features />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}