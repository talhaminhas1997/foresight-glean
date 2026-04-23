"use client";

import { useState } from "react";
import { AboutModal } from "./AboutModal";

export function OrientationHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="w-full border-b border-[#e5e5e5] flex items-center justify-between px-6 py-3"
      style={{ background: "var(--glean-tint)" }}
    >
      <div className="flex items-baseline gap-3 min-w-0">
        <span
          className="text-[10px] uppercase tracking-[0.14em] font-medium"
          style={{ color: "var(--glean)" }}
        >
          by Glean
        </span>
        <span className="text-[15px] font-semibold tracking-tight text-[#0a0a0a]">
          Foresight
        </span>
        <span className="hidden md:inline text-[13px] text-[#525252] truncate">
          A proactive project intelligence layer for construction megaprojects.
        </span>
      </div>
      <div className="flex items-center gap-4 shrink-0">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="text-[12.5px] text-[#525252] hover:text-[#0a0a0a] transition-colors"
        >
          About this demo
        </button>
        <a
          href="#prd"
          className="text-[12.5px] text-[#525252] hover:text-[#0a0a0a] transition-colors"
        >
          PRD
        </a>
      </div>
      <AboutModal open={open} onClose={() => setOpen(false)} />
    </header>
  );
}
