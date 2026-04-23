"use client";

import { cn } from "@/lib/cn";

export function ConversationListItem({
  title,
  timestamp,
  caption,
  captionTone,
  active,
  onClick,
  unread,
}: {
  title: string;
  timestamp: string;
  caption?: string;
  captionTone?: "urgent" | "high" | "muted";
  active?: boolean;
  onClick?: () => void;
  unread?: boolean;
}) {
  const captionColor =
    captionTone === "urgent"
      ? "var(--urgent)"
      : captionTone === "high"
        ? "var(--high)"
        : "#737373";

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-full text-left px-2.5 py-2 rounded-md transition-colors group",
        active
          ? "bg-[#eef0ff]"
          : "hover:bg-[#f5f5f5]",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span
          className={cn(
            "text-[13px] leading-[1.35] line-clamp-2 flex-1",
            unread ? "font-medium text-[#0a0a0a]" : "font-normal text-[#404040]",
            active && "text-[#0a0a0a]",
          )}
        >
          {title}
        </span>
        <span className="text-[11px] text-[#a3a3a3] shrink-0 mt-0.5">
          {timestamp}
        </span>
      </div>
      {caption && (
        <div
          className="text-[11px] mt-1 leading-tight"
          style={{ color: captionColor }}
        >
          {caption}
        </div>
      )}
    </button>
  );
}
