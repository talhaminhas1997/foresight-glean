"use client";

import { motion } from "framer-motion";

const POINTS = [
  {
    eyebrow: "Model capability",
    title: "Drawings and specs finally parse.",
    body: "A year ago, agents couldn't reliably read a construction drawing or reason over a 400-page technical provisions document. Today they can — long context and multimodal reasoning crossed the line where a construction-native agent layer becomes possible at all.",
  },
  {
    eyebrow: "Data flywheel",
    title: "Every project makes the next one sharper.",
    body: "Every RFI resolved, every submittal reviewed, every risk caught becomes structured memory. Foresight gets better on your projects — and better still across the institutional memory of every firm on the platform.",
  },
  {
    eyebrow: "Trust shift",
    title: "Construction is ready for agents that act.",
    body: "PMs are past the \"AI copilot\" demo fatigue. They want something that drafts the RFI, routes it, chases the sub, and tells them when the clock is about to run out. The market has crossed from assist to act.",
  },
];

export function WhyNow() {
  return (
    <section className="relative border-t border-[var(--glean-slate-200)] bg-[var(--glean-paper)]">
      <div className="max-w-[1100px] mx-auto px-6 py-24 sm:py-28">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 max-w-[720px]"
        >
          <div className="mono-label mb-3">Why now</div>
          <h2 className="text-[32px] sm:text-[44px] leading-[1.08] tracking-[-0.025em] font-semibold text-[var(--glean-ink)]">
            Three shifts converged. Foresight is what they add up to.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {POINTS.map((p, idx) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div
                className="mono-label mb-3"
                style={{ color: "var(--glean-indigo)" }}
              >
                0{idx + 1} · {p.eyebrow}
              </div>
              <h3 className="text-[18px] font-semibold tracking-tight text-[var(--glean-ink)] mb-3 leading-[1.25]">
                {p.title}
              </h3>
              <p className="text-[14px] text-[var(--glean-slate-700)] leading-[1.6]">
                {p.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
