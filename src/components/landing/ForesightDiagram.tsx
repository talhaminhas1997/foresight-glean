"use client";

import { motion } from "framer-motion";
import { GleanLogo } from "../GleanLogo";
import { EntityIcon, AgentIcon, SourceMark } from "./DiagramIcons";

/**
 * Four-tier architecture diagram.
 *
 * Tier 1 — Source systems (7 integrations)
 * Tier 2 — Project entities (7 document/work types)
 * Tier 3 — Foresight core (radar/orbital motif, indigo glow)
 * Tier 4 — Agents (5 specialist agents)
 *
 * Connection lines are thin muted indigo; small glowing dots pulse to
 * suggest data flow from sources -> entities -> core -> agents.
 *
 * NOTE: Mobile stacks vertically; we hide the connection-line SVG on
 * mobile and let the tiers flow as separate cards. The centerpiece core
 * stays large on all viewports.
 */
const SOURCES = [
  { name: "Autodesk Construction Cloud", short: "Autodesk" },
  { name: "Procore", short: "Procore" },
  { name: "Oracle P6", short: "Oracle P6" },
  { name: "Box", short: "Box" },
  { name: "SharePoint", short: "SharePoint" },
  { name: "Egnyte", short: "Egnyte" },
  { name: "Dropbox", short: "Dropbox" },
];

const ENTITIES = [
  { key: "drawings", label: "Drawings" },
  { key: "rfis", label: "RFIs" },
  { key: "schedules", label: "Schedules" },
  { key: "submittals", label: "Submittals" },
  { key: "contracts", label: "Contracts" },
  { key: "changes", label: "Change Orders" },
  { key: "bids", label: "Bids" },
] as const;

const AGENTS = [
  {
    key: "rfi",
    name: "RFI Agent",
    desc: "Drafts, tracks, and chases responses",
  },
  {
    key: "submittal",
    name: "Submittal Reviewer",
    desc: "Flags spec gaps before they ship",
  },
  {
    key: "schedule",
    name: "Schedule Guardian",
    desc: "Predicts slips 2–6 weeks out",
  },
  {
    key: "risk",
    name: "Risk Scout",
    desc: "Surfaces contract + field risk",
  },
  {
    key: "field",
    name: "Field Assistant",
    desc: "Answers on-site questions instantly",
  },
] as const;

const ORBIT_LABELS = ["RFIs", "Submittals", "Schedule", "Risk", "Quality", "Cost"];

export function ForesightDiagram() {
  return (
    <section id="how-it-works" className="relative">
      <div className="max-w-[1200px] mx-auto px-6 py-24 sm:py-32">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <div className="mono-label mb-3">Architecture</div>
          <h2 className="text-[32px] sm:text-[44px] leading-[1.08] tracking-[-0.025em] font-semibold text-[var(--glean-ink)] max-w-[760px] mx-auto">
            From fragmented tools to a single, acting intelligence layer.
          </h2>
          <p className="mt-5 text-[15.5px] text-[var(--glean-slate-500)] max-w-[620px] mx-auto">
            Foresight ingests everything your project generates, resolves it
            into a live project model, and dispatches specialist agents that
            actually move work.
          </p>
        </motion.div>

        {/* Diagram container */}
        <div className="relative">
          {/* TIER 1 — Sources */}
          <TierLabel label="Inputs — source systems" />
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 mb-5"
          >
            {SOURCES.map((s) => (
              <SourceCard key={s.name} name={s.short} full={s.name} />
            ))}
          </motion.div>

          {/* Connector sources -> entities */}
          <ConnectorStrip />

          {/* TIER 2 — Entities */}
          <TierLabel label="Entities — what Foresight understands" className="mt-6" />
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 mb-5"
          >
            {ENTITIES.map((e) => (
              <EntityCard key={e.key} kind={e.key} label={e.label} />
            ))}
          </motion.div>

          {/* Connector entities -> core */}
          <ConnectorFunnel />

          {/* TIER 3 — Core */}
          <div className="flex justify-center my-2">
            <CoreVisual />
          </div>

          {/* Connector core -> agents */}
          <ConnectorFan />

          {/* TIER 4 — Agents */}
          <TierLabel label="Agents — what Foresight does" className="mt-6" id="agents" />
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
          >
            {AGENTS.map((a) => (
              <AgentCard key={a.key} kind={a.key} name={a.name} desc={a.desc} />
            ))}
          </motion.div>
        </div>

        {/* Orbit label legend — tiny footer under diagram */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11.5px] text-[var(--glean-slate-500)]">
          <span className="mono-label">Foresight tracks</span>
          {ORBIT_LABELS.map((l) => (
            <span key={l} className="text-[12px] text-[var(--glean-slate-700)]">
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── helpers ─────────────────────────── */

function TierLabel({
  label,
  className = "",
  id,
}: {
  label: string;
  className?: string;
  id?: string;
}) {
  return (
    <div id={id} className={`flex items-center gap-2.5 mb-3 ${className}`}>
      <span
        className="inline-flex w-1 h-1 rounded-full"
        style={{ background: "var(--glean-indigo)" }}
      />
      <span className="mono-label">{label}</span>
      <span className="flex-1 h-px bg-[var(--glean-slate-200)]" />
    </div>
  );
}

function SourceCard({ name, full }: { name: string; full: string }) {
  return (
    <div
      title={full}
      className="h-11 rounded-lg border border-[var(--glean-slate-200)] bg-white px-3 flex items-center gap-2 hover:border-[var(--glean-indigo)]/40 hover:shadow-[0_4px_12px_-4px_rgba(52,60,237,0.15)] transition-all"
    >
      <SourceMark name={name} />
      <span className="text-[12px] font-medium text-[var(--glean-slate-700)] truncate">
        {name}
      </span>
    </div>
  );
}

function EntityCard({
  kind,
  label,
}: {
  kind: (typeof ENTITIES)[number]["key"];
  label: string;
}) {
  return (
    <div className="h-14 rounded-lg border border-[var(--glean-slate-200)] bg-[var(--glean-paper)] flex flex-col items-center justify-center gap-1 hover:border-[var(--glean-indigo)]/40 transition-colors">
      <EntityIcon kind={kind} />
      <span className="text-[11.5px] font-medium text-[var(--glean-slate-700)]">
        {label}
      </span>
    </div>
  );
}

function AgentCard({
  kind,
  name,
  desc,
}: {
  kind: (typeof AGENTS)[number]["key"];
  name: string;
  desc: string;
}) {
  return (
    <div className="gradient-border rounded-xl p-[1px]">
      <div className="rounded-[11px] bg-white p-4 flex flex-col gap-2 h-full">
        <div className="flex items-center gap-2">
          <AgentIcon kind={kind} />
          <span className="text-[13.5px] font-semibold text-[var(--glean-ink)] tracking-tight">
            {name}
          </span>
        </div>
        <p className="text-[12px] text-[var(--glean-slate-500)] leading-[1.45]">
          {desc}
        </p>
      </div>
    </div>
  );
}

function ConnectorStrip() {
  // 7 thin vertical lines with pulsing dots; decorative only
  return (
    <div
      className="hidden sm:grid grid-cols-7 gap-2.5 h-10 mb-1"
      aria-hidden
    >
      {Array.from({ length: 7 }).map((_, i) => (
        <div
          key={i}
          className="flex flex-col items-center justify-between py-1"
        >
          <span
            className="w-1 h-1 rounded-full flow-pulse"
            style={{
              background: "var(--glean-indigo)",
              animationDelay: `${i * 0.18}s`,
            }}
          />
          <span className="w-px flex-1 my-0.5 bg-gradient-to-b from-[var(--glean-indigo)]/30 to-[var(--glean-violet)]/20" />
          <span
            className="w-1 h-1 rounded-full flow-pulse"
            style={{
              background: "var(--glean-violet)",
              animationDelay: `${i * 0.18 + 0.4}s`,
            }}
          />
        </div>
      ))}
    </div>
  );
}

function ConnectorFunnel() {
  return (
    <div className="hidden sm:flex justify-center my-2" aria-hidden>
      <svg
        width="100%"
        height="60"
        viewBox="0 0 400 60"
        preserveAspectRatio="none"
        className="max-w-[680px]"
      >
        <defs>
          <linearGradient id="funnelGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#343CED" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        {Array.from({ length: 7 }).map((_, i) => {
          const x1 = 28 + i * 57;
          const x2 = 200;
          return (
            <line
              key={i}
              x1={x1}
              y1={0}
              x2={x2}
              y2={60}
              stroke="url(#funnelGrad)"
              strokeWidth={1}
            />
          );
        })}
        <circle cx={200} cy={60} r={3} fill="#343CED" />
      </svg>
    </div>
  );
}

function ConnectorFan() {
  return (
    <div className="hidden sm:flex justify-center my-2" aria-hidden>
      <svg
        width="100%"
        height="60"
        viewBox="0 0 500 60"
        preserveAspectRatio="none"
        className="max-w-[820px]"
      >
        <defs>
          <linearGradient id="fanGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#343CED" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        {Array.from({ length: 5 }).map((_, i) => {
          const x2 = 50 + i * 100;
          return (
            <line
              key={i}
              x1={250}
              y1={0}
              x2={x2}
              y2={60}
              stroke="url(#fanGrad)"
              strokeWidth={1}
            />
          );
        })}
        <circle cx={250} cy={0} r={3} fill="#343CED" />
      </svg>
    </div>
  );
}

function CoreVisual() {
  return (
    <div className="relative w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] flex items-center justify-center">
      {/* Outer glow */}
      <div
        className="absolute inset-0 rounded-full blur-3xl opacity-70"
        style={{
          background:
            "radial-gradient(circle at center, rgba(52,60,237,0.35) 0%, rgba(139,92,246,0.25) 40%, transparent 70%)",
        }}
      />

      {/* Radar rings */}
      <div className="absolute inset-0 flex items-center justify-center" aria-hidden>
        {[1, 2, 3].map((r) => (
          <div
            key={r}
            className="absolute rounded-full border border-[var(--glean-indigo)]/15"
            style={{
              width: `${70 + r * 22}%`,
              height: `${70 + r * 22}%`,
            }}
          />
        ))}
      </div>

      {/* Radar sweep arc */}
      <div className="absolute inset-0 flex items-center justify-center" aria-hidden>
        <div
          className="radar-sweep absolute w-full h-full rounded-full"
          style={{
            background:
              "conic-gradient(from 0deg, rgba(52,60,237,0.28) 0deg, rgba(52,60,237,0.02) 60deg, transparent 100deg)",
          }}
        />
      </div>

      {/* Orbiting labels (outer ring) */}
      <div className="absolute inset-0 flex items-center justify-center orbit-slow" aria-hidden>
        {ORBIT_LABELS.map((label, i) => {
          const angle = (i * 360) / ORBIT_LABELS.length;
          return (
            <div
              key={label}
              className="absolute"
              style={{
                transform: `rotate(${angle}deg) translate(0, -150px) rotate(-${angle}deg)`,
              }}
            >
              <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-white border border-[var(--glean-slate-200)] shadow-sm">
                <span
                  className="w-1 h-1 rounded-full"
                  style={{ background: "var(--glean-indigo)" }}
                />
                <span className="mono-label text-[9.5px]">{label}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Inner ring dots (reverse orbit) */}
      <div
        className="absolute inset-0 flex items-center justify-center orbit-reverse"
        aria-hidden
      >
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * 360) / 8;
          return (
            <div
              key={i}
              className="absolute"
              style={{
                transform: `rotate(${angle}deg) translate(0, -95px)`,
              }}
            >
              <span
                className="block w-1 h-1 rounded-full"
                style={{ background: "var(--glean-violet)" }}
              />
            </div>
          );
        })}
      </div>

      {/* Core disc */}
      <div
        className="relative z-10 w-[148px] h-[148px] sm:w-[172px] sm:h-[172px] rounded-full flex flex-col items-center justify-center shadow-[0_20px_60px_-15px_rgba(52,60,237,0.55)]"
        style={{
          background:
            "radial-gradient(circle at 35% 30%, #5862ff 0%, #343CED 55%, #2a31c8 100%)",
        }}
      >
        <span className="mono-label text-white/80 text-[9.5px] mb-1">
          Foresight
        </span>
        <span className="text-white font-semibold text-[15px] tracking-tight">
          Core
        </span>
        <div className="mt-2 flex items-center gap-1.5 px-2 py-1 rounded-full bg-white/12 backdrop-blur-sm border border-white/20">
          <GleanLogo size={11} />
          <span
            className="text-[9px] uppercase tracking-[0.14em] font-medium text-white/90"
            style={{ letterSpacing: "0.14em" }}
          >
            Built on Glean
          </span>
        </div>
      </div>
    </div>
  );
}
