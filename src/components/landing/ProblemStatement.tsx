"use client";

import { motion } from "framer-motion";

export function ProblemStatement() {
  return (
    <section className="relative border-y border-[var(--glean-slate-200)] bg-[var(--glean-paper)]">
      <div className="max-w-[1100px] mx-auto px-6 py-20 sm:py-28">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-[860px]"
        >
          <div className="mono-label mb-5">The problem</div>
          <p className="text-[28px] sm:text-[40px] lg:text-[48px] leading-[1.12] tracking-[-0.025em] font-semibold text-[var(--glean-ink)]">
            Construction runs on knowledge locked in{" "}
            <span className="relative inline-block">
              <span
                className="relative z-10"
                style={{ color: "var(--glean-indigo)" }}
              >
                47 different tools.
              </span>
            </span>{" "}
            Today, your PM is the integration layer.
          </p>
          <p className="mt-7 text-[16px] sm:text-[17px] leading-[1.6] text-[var(--glean-slate-700)] max-w-[680px]">
            The cost overruns, the NCRs, the schedule slips — they&rsquo;re
            almost never surprises. They&rsquo;re just buried in your tools.
            Foresight digs them out, connects the dots, and acts before the
            clock runs out.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
