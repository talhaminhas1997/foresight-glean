"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(52,60,237,0.12) 0%, rgba(139,92,246,0.06) 40%, transparent 70%)",
        }}
      />

      <div className="relative max-w-[1100px] mx-auto px-6 pt-20 pb-24 sm:pt-28 sm:pb-32">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-2 mb-7"
        >
          <span
            className="inline-flex w-1.5 h-1.5 rounded-full"
            style={{ background: "var(--glean-indigo)" }}
          />
          <span className="mono-label" style={{ color: "var(--glean-indigo)" }}>
            Foresight by Glean
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="text-center text-[44px] sm:text-[64px] lg:text-[76px] leading-[1.02] tracking-[-0.035em] font-semibold text-[var(--glean-ink)] max-w-[980px] mx-auto"
        >
          See around corners <br className="hidden sm:block" />
          on every project.
        </motion.h1>

        {/* Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-7 text-center text-[16.5px] sm:text-[18px] leading-[1.55] text-[var(--glean-slate-700)] max-w-[720px] mx-auto"
        >
          Foresight unifies every drawing, RFI, submittal, schedule, and
          contract across your project tools — then deploys intelligent agents
          that draft, review, predict, and protect the schedule.
        </motion.p>

        {/* Built on Glean credential */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-6 flex items-center justify-center gap-2"
        >
          <span
            className="inline-flex w-1.5 h-1.5 rounded-full"
            style={{ background: "var(--glean-violet)" }}
          />
          <span className="text-[12.5px] text-[var(--glean-slate-500)] tracking-tight">
            Built on Glean&rsquo;s enterprise platform. Inherits the permissions
            model, governance, and security posture Fortune 500s already trust.
          </span>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5"
        >
          <Link
            href="/app"
            className="group inline-flex items-center gap-1.5 px-5 py-3 rounded-lg text-[14px] font-medium text-white bg-[var(--glean-indigo)] hover:bg-[var(--glean-indigo-hover)] shadow-[0_1px_2px_rgba(10,10,15,0.08),0_8px_20px_-8px_rgba(52,60,237,0.45)] transition-all"
          >
            Launch demo
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
          <a
            href="#how-it-works"
            className="group inline-flex items-center gap-1.5 px-5 py-3 rounded-lg text-[14px] font-medium text-[var(--glean-slate-700)] hover:text-[var(--glean-ink)] transition-colors"
          >
            See how it works
            <ChevronRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </a>
        </motion.div>

        {/* Micro-stat chip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-14 flex items-center justify-center"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[var(--glean-slate-200)] bg-white/80 backdrop-blur-sm">
            <span
              className="inline-flex w-1.5 h-1.5 rounded-full pulse-soft"
              style={{ background: "var(--glean-indigo)" }}
            />
            <span className="text-[12.5px] text-[var(--glean-slate-700)]">
              Live demo: Contract Sentinel — flagging 4 risks on a $3.9B
              megaproject
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
