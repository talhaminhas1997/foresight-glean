"use client";

import Link from "next/link";
import { GleanLogo } from "../GleanLogo";

export function Nav() {
  return (
    <nav className="w-full border-b border-[var(--glean-slate-200)] bg-white/80 backdrop-blur-sm sticky top-0 z-40">
      <div className="max-w-[1200px] mx-auto px-6 py-3.5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <GleanLogo size={20} />
          <span className="text-[14px] font-semibold tracking-tight text-[var(--glean-ink)]">
            Foresight
          </span>
          <span className="mono-label hidden sm:inline ml-1">by Glean</span>
        </Link>
        <div className="flex items-center gap-5">
          <a
            href="#how-it-works"
            className="hidden md:block text-[13.5px] text-[var(--glean-slate-700)] hover:text-[var(--glean-ink)] transition-colors"
          >
            How it works
          </a>
          <a
            href="#agents"
            className="hidden md:block text-[13.5px] text-[var(--glean-slate-700)] hover:text-[var(--glean-ink)] transition-colors"
          >
            Agents
          </a>
          <a
            href="#platform"
            className="hidden md:block text-[13.5px] text-[var(--glean-slate-700)] hover:text-[var(--glean-ink)] transition-colors"
          >
            Platform
          </a>
          <Link
            href="/app"
            className="text-[13.5px] font-medium px-3.5 py-1.5 rounded-md text-white bg-[var(--glean-indigo)] hover:bg-[var(--glean-indigo-hover)] transition-colors"
          >
            Launch demo
          </Link>
        </div>
      </div>
    </nav>
  );
}
