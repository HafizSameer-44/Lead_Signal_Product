"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

// Placeholder page. Kal yahan real Supabase login/signup banayenge.
export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "signup">("signup");

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-5">
      <div className="bg-dots bg-dots-fade pointer-events-none absolute inset-0" />
      <div className="glow pointer-events-none absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="card relative w-full max-w-md rounded-3xl p-7 sm:p-9"
      >
        <Link href="/" className="mb-6 flex items-center gap-2 font-semibold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-neutral-950 text-sm text-white">L</span>
          LeadSignal
        </Link>

        <div className="grid grid-cols-2 rounded-xl bg-neutral-100 p-1 text-sm font-medium">
          {(["signup", "login"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`rounded-lg py-2 transition ${
                mode === m ? "bg-white shadow-sm" : "text-neutral-500"
              }`}
            >
              {m === "signup" ? "Sign up" : "Log in"}
            </button>
          ))}
        </div>

        <div className="mt-8 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-indigo-50 text-2xl">
            🚧
          </span>
          <h1 className="mt-5 text-2xl font-bold tracking-tight">
            {mode === "signup" ? "Sign up is coming soon" : "Log in is coming soon"}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-neutral-500">
            We are still building this part. Right now this page is under construction.
            Join early access and we will let you know as soon as it is live.
          </p>
        </div>

        <div className="mt-8 space-y-3">
          <Link
            href="/#waitlist"
            className="block w-full rounded-xl bg-neutral-950 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-neutral-800"
          >
            Join early access
          </Link>
          <Link
            href="/"
            className="block w-full rounded-xl border border-neutral-300 py-3.5 text-center text-sm font-semibold text-neutral-900 transition hover:bg-neutral-50"
          >
            Back to home
          </Link>
        </div>
      </motion.div>
    </main>
  );
}