"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GleanLogo } from "../GleanLogo";

export function CTAFooter() {
  return (
    <section className="relative border-t border-[var(--glean-slate-200)] overflow-hidden">
      {/* Ambient indigo gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 110%, rgba(52,60,237,0.10) 0%, rgba(139,92,246,0.05) 30%, transparent 60%)",
        }}
      />

      <div className="relative max-w-[1100px] mx-auto px-6 py-28 sm:py-32 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-[36px] sm:text-[52px] leading-[1.08] tracking-[-0.03em] font-semibold text-[var(--glean-ink)] max-w-[820px] mx-auto"
        >
          Stop being the integration layer. <br className="hidden sm:block" />
          <span style={{ color: "var(--glean-indigo)" }}>
            Start seeing around corners.
          </span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Link
            href="/app"
            className="group inline-flex items-center gap-1.5 px-6 py-3.5 rounded-lg text-[14.5px] font-medium text-white bg-[var(--glean-indigo)] hover:bg-[var(--glean-indigo-hover)] shadow-[0_1px_2px_rgba(10,10,15,0.08),0_10px_28px_-10px_rgba(52,60,237,0.55)] transition-all"
          >
            Launch the live demo
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
          <a
            href="mailto:hello@glean.com?subject=Foresight%20access"
            className="inline-flex items-center gap-1.5 px-6 py-3.5 rounded-lg text-[14.5px] font-medium text-[var(--glean-slate-700)] border border-[var(--glean-slate-200)] hover:border-[var(--glean-slate-400)] hover:text-[var(--glean-ink)] transition-colors bg-white"
          >
            Request access
          </a>
        </motion.div>
      </div>

      {/* Footer lockup */}
      <div className="relative border-t border-[var(--glean-slate-200)]">
        <div className="max-w-[1100px] mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <GleanLogo size={16} />
            <span className="text-[12.5px] font-medium text-[var(--glean-slate-700)] tracking-tight">
              Foresight
            </span>
            <span className="mono-label">by Glean</span>
          </div>
          <div className="text-[12px] text-[var(--glean-slate-400)]">
            A Forward-Deployed PM take-home submission · Not a real product
          </div>
        </div>
      </div>
    </section>
  );
}
