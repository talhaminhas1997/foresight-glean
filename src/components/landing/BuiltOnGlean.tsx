"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Plug, Building2 } from "lucide-react";
import { GleanLogo } from "../GleanLogo";

const POINTS = [
  {
    icon: ShieldCheck,
    title: "Enterprise permissions inherited.",
    body: "Every document Foresight reasons over respects the access controls already in your source systems. No new permission model to maintain.",
  },
  {
    icon: Plug,
    title: "100+ enterprise connectors, out of the box.",
    body: "Glean already indexes most of what construction firms run — SharePoint, Box, email, Slack, Jira. Foresight plugs the construction-native sources on top.",
  },
  {
    icon: Building2,
    title: "Trusted by Fortune 500 security teams.",
    body: "SOC 2 Type II, ISO 27001, zero data training. Foresight inherits the posture that security teams at companies like Databricks, Pinterest, and Confluent have already vetted.",
  },
];

export function BuiltOnGlean() {
  return (
    <section className="relative">
      <div className="max-w-[1100px] mx-auto px-6 py-24 sm:py-28">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 max-w-[720px]"
        >
          <div className="flex items-center gap-2 mb-4">
            <GleanLogo size={18} />
            <span className="mono-label">Built on Glean</span>
          </div>
          <h2 className="text-[32px] sm:text-[44px] leading-[1.08] tracking-[-0.025em] font-semibold text-[var(--glean-ink)]">
            Not a startup experiment.{" "}
            <span style={{ color: "var(--glean-indigo)" }}>
              The natural expansion
            </span>{" "}
            of a platform that already runs at Fortune 500 scale.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {POINTS.map((p, idx) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-5 rounded-xl border border-[var(--glean-slate-200)] bg-white hover:border-[var(--glean-indigo)]/30 transition-colors"
            >
              <p.icon
                size={18}
                style={{ color: "var(--glean-indigo)" }}
                className="mb-4"
              />
              <h3 className="text-[15.5px] font-semibold tracking-tight text-[var(--glean-ink)] mb-2 leading-[1.3]">
                {p.title}
              </h3>
              <p className="text-[13.5px] text-[var(--glean-slate-500)] leading-[1.55]">
                {p.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
