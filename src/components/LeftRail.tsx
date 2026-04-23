"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, Sparkles } from "lucide-react";
import { GleanLogo } from "./GleanLogo";
import { ConversationListItem } from "./ConversationListItem";
import { FORESIGHT_CONVERSATIONS } from "@/lib/fixtures/conversations";
import { USER_CONVERSATIONS } from "@/lib/fixtures/userConversations";
import type { ConversationId } from "@/types/foresight";
import { cn } from "@/lib/cn";

export function LeftRail({
  activeId,
  onSelect,
  readIds,
}: {
  activeId: ConversationId | null;
  onSelect: (id: ConversationId) => void;
  readIds: Set<ConversationId>;
}) {
  const [foresightOpen, setForesightOpen] = useState(true);

  const newCount = FORESIGHT_CONVERSATIONS.filter((c) => !readIds.has(c.id)).length;

  const urgent = FORESIGHT_CONVERSATIONS.filter((c) => c.priority === "urgent");
  const high = FORESIGHT_CONVERSATIONS.filter((c) => c.priority === "high");
  const all = FORESIGHT_CONVERSATIONS.filter((c) => c.priority === "all");

  return (
    <aside className="w-[280px] shrink-0 border-r border-[#e5e5e5] bg-[#fafafa] flex flex-col h-full">
      {/* App header */}
      <div className="px-4 pt-4 pb-3 flex items-center gap-2 border-b border-[#ececec]">
        <GleanLogo size={20} />
        <span className="text-[13.5px] font-medium tracking-tight text-[#0a0a0a]">
          Glean Assistant
        </span>
      </div>

      {/* Foresight section */}
      <div className="px-3 pt-4">
        <button
          type="button"
          onClick={() => setForesightOpen((v) => !v)}
          className="w-full flex items-center justify-between px-1.5 py-1 group"
        >
          <div className="flex items-center gap-1.5 min-w-0">
            {foresightOpen ? (
              <ChevronDown size={13} className="text-[#737373]" />
            ) : (
              <ChevronRight size={13} className="text-[#737373]" />
            )}
            <Sparkles size={12} style={{ color: "var(--glean)" }} />
            <span className="text-[12.5px] font-semibold text-[#0a0a0a] tracking-tight">
              Foresight
            </span>
          </div>
          {newCount > 0 && (
            <span
              className={cn(
                "text-[10.5px] font-semibold px-1.5 py-0.5 rounded-full text-white",
                newCount > 0 && "pulse-soft",
              )}
              style={{ background: "var(--glean)" }}
            >
              {newCount} new
            </span>
          )}
        </button>
        <div className="pl-[18px] pr-1.5 pb-1">
          <span className="text-[10.5px] text-[#737373]">
            by Glean — proactive intelligence
          </span>
        </div>

        {foresightOpen && (
          <div className="mt-2 space-y-3">
            <Subsection
              label="Urgent"
              count={urgent.length}
              tone="urgent"
              items={urgent}
              activeId={activeId}
              onSelect={onSelect}
              readIds={readIds}
            />
            <Subsection
              label="High priority"
              count={high.length}
              tone="high"
              items={high}
              activeId={activeId}
              onSelect={onSelect}
              readIds={readIds}
            />
            <Subsection
              label="All activity"
              count={all.length}
              tone="muted"
              items={all}
              activeId={activeId}
              onSelect={onSelect}
              readIds={readIds}
            />
          </div>
        )}
      </div>

      <div className="mx-3 my-4 border-t border-[#ececec]" />

      {/* Your conversations */}
      <div className="px-3 flex-1 min-h-0 overflow-y-auto">
        <div className="px-1.5 pb-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#737373]">
            Your conversations
          </span>
        </div>
        <div className="space-y-0.5">
          {USER_CONVERSATIONS.map((c) => (
            <ConversationListItem
              key={c.id}
              title={c.title}
              timestamp={c.timestamp}
              unread={false}
            />
          ))}
        </div>
      </div>

      {/* User chip */}
      <div className="border-t border-[#ececec] px-3 py-3 flex items-center gap-2.5">
        <div
          className="w-7 h-7 rounded-full bg-[#e5e5e5] flex items-center justify-center text-[11px] font-semibold text-[#525252]"
          aria-hidden
        >
          MC
        </div>
        <div className="min-w-0">
          <div className="text-[12.5px] font-medium text-[#0a0a0a] leading-tight">
            Marcus Chen
          </div>
          <div className="text-[11px] text-[#737373] leading-tight">
            Deputy PM · HRCP JV
          </div>
        </div>
      </div>
    </aside>
  );
}

function Subsection({
  label,
  count,
  tone,
  items,
  activeId,
  onSelect,
  readIds,
}: {
  label: string;
  count: number;
  tone: "urgent" | "high" | "muted";
  items: typeof FORESIGHT_CONVERSATIONS;
  activeId: ConversationId | null;
  onSelect: (id: ConversationId) => void;
  readIds: Set<ConversationId>;
}) {
  const pipColor =
    tone === "urgent"
      ? "var(--urgent)"
      : tone === "high"
        ? "var(--high)"
        : "#a3a3a3";

  return (
    <div>
      <div className="flex items-center gap-1.5 px-1.5 pb-1">
        <span
          className="w-1.5 h-1.5 rounded-full shrink-0"
          style={{ background: pipColor }}
          aria-hidden
        />
        <span className="text-[11px] font-semibold text-[#525252] tracking-tight">
          {label} ({count})
        </span>
      </div>
      <div className="space-y-0.5">
        {items.map((c) => (
          <ConversationListItem
            key={c.id}
            title={c.railTitle}
            timestamp={c.timestamp}
            caption={c.caption}
            captionTone={c.captionTone}
            active={activeId === c.id}
            onClick={() => onSelect(c.id)}
            unread={!readIds.has(c.id)}
          />
        ))}
      </div>
    </div>
  );
}
