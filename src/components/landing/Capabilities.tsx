"use client";

import { motion } from "framer-motion";
import { Cable, Layers, Bot } from "lucide-react";

const COLUMNS = [
  {
    icon: Cable,
    eyebrow: "Connects everything",
    title: "One layer across every project tool.",
    items: [
      "Autodesk Construction Cloud",
      "Procore",
      "Oracle Primavera P6",
      "SharePoint",
      "Box",
      "Egnyte",
      "Dropbox",
    ],
    body: "No rip-and-replace. Foresight reads from where your work already lives.",
  },
  {
    icon: Layers,
    eyebrow: "Understands your project",
    title: "Not files. Project entities.",
    items: [
      "Drawings",
      "RFIs",
      "Schedules",
      "Submittals",
      "Contracts",
      "Change orders",
      "Bids",
    ],
    body: "Every document is resolved into a typed, linked node in your project model — so agents can actually reason over it.",
  },
  {
    icon: Bot,
    eyebrow: "Deploys agents",
    title: "Specialist agents, not a chatbot.",
    items: [
      "RFI Agent",
      "Submittal Reviewer",
      "Schedule Guardian",
      "Risk Scout",
      "Field Assistant",
    ],
    body: "Each agent owns a workflow end-to-end: drafts, routes, tracks, and flags the moment something deserves your attention.",
  },
];

export function Capabilities() {
  return (
    <section id="platform" className="relative border-t border-[var(--glean-slate-200)]">
      <div className="max-w-[1200px] mx-auto px-6 py-24 sm:py-28">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-14 max-w-[680px]"
        >
          <div className="mono-label mb-3">What Foresight does</div>
          <h2 className="text-[32px] sm:text-[44px] leading-[1.08] tracking-[-0.025em] font-semibold text-[var(--glean-ink)]">
            Three primitives, deployed together.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {COLUMNS.map((col, idx) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="gradient-border rounded-2xl p-[1px] h-full"
            >
              <div className="rounded-[15px] bg-white p-6 h-full flex flex-col">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center mb-5"
                  style={{ background: "var(--glean-indigo-tint)" }}
                >
                  <col.icon size={18} style={{ color: "var(--glean-indigo)" }} />
                </div>
                <div className="mono-label mb-2">{col.eyebrow}</div>
                <h3 className="text-[20px] font-semibold tracking-tight text-[var(--glean-ink)] leading-[1.2] mb-4">
                  {col.title}
                </h3>
                <ul className="space-y-1.5 mb-5">
                  {col.items.map((item) => (
                    <li
                      key={item}
                      className="text-[13.5px] text-[var(--glean-slate-700)] flex items-center gap-2"
                    >
                      <span
                        className="w-1 h-1 rounded-full shrink-0"
                        style={{ background: "var(--glean-indigo)" }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="text-[13px] text-[var(--glean-slate-500)] mt-auto leading-[1.55]">
                  {col.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
