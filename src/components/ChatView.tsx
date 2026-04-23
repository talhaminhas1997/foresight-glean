"use client";

import { useEffect, useRef, useState } from "react";
import { Send, AlertCircle } from "lucide-react";
import { Message, TypingIndicator } from "./Message";
import { getConversation } from "@/lib/fixtures/conversations";
import type {
  ConversationId,
  Message as MessageType,
} from "@/types/foresight";

export function ChatView({
  conversationId,
  messages,
  onSend,
  busy,
  error,
}: {
  conversationId: ConversationId;
  messages: MessageType[];
  onSend: (content: string) => void;
  busy: boolean;
  error: string | null;
}) {
  const conversation = getConversation(conversationId);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const taRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    // Scroll to bottom on new content
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, busy]);

  useEffect(() => {
    // Auto-resize textarea
    const ta = taRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = Math.min(ta.scrollHeight, 200) + "px";
  }, [input]);

  if (!conversation) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || busy) return;
    onSend(trimmed);
    setInput("");
  };

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Top bar with conversation title */}
      <div className="border-b border-[#ececec] px-6 py-3 flex items-center justify-between">
        <div className="min-w-0">
          <div className="text-[14px] font-semibold text-[#0a0a0a] truncate">
            {conversation.fullTitle}
          </div>
          <div className="text-[11.5px] text-[#737373]">
            Initiated by Contract Sentinel · {conversation.timestamp}
          </div>
        </div>
        <div
          className="w-8 h-8 rounded-full bg-[#e5e5e5] flex items-center justify-center text-[11px] font-semibold text-[#525252]"
          aria-hidden
        >
          MC
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-6">
        <div className="max-w-[760px] mx-auto space-y-6">
          {messages.map((m) => (
            <Message key={m.id} message={m} />
          ))}
          {busy && messages[messages.length - 1]?.role === "user" && (
            <TypingIndicator />
          )}
          {error && (
            <div className="flex items-start gap-2 px-3 py-2.5 rounded-md bg-[#fef3f2] border border-[#fecdca] text-[13px] text-[#912018]">
              <AlertCircle size={14} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>
      </div>

      {/* Input bar */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-[#ececec] px-6 py-4 bg-white"
      >
        <div className="max-w-[760px] mx-auto">
          <div className="relative flex items-end gap-2 border border-[#e5e5e5] rounded-xl bg-white shadow-sm focus-within:border-[#a3a3a3] focus-within:shadow transition-all px-3 py-2.5">
            <textarea
              ref={taRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
              placeholder="Ask Glean anything..."
              rows={1}
              disabled={busy}
              className="flex-1 resize-none outline-none text-[14px] leading-[1.5] bg-transparent placeholder:text-[#a3a3a3] disabled:opacity-60 max-h-[200px]"
            />
            <button
              type="submit"
              disabled={!input.trim() || busy}
              className="shrink-0 p-2 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed transition-colors hover:bg-[#f5f5f5]"
              style={{ color: input.trim() && !busy ? "var(--glean)" : "#a3a3a3" }}
              aria-label="Send"
            >
              <Send size={16} />
            </button>
          </div>
          <div className="text-[11px] text-[#a3a3a3] text-center mt-2">
            Responses generated live by Claude. Actions are simulated.
          </div>
        </div>
      </form>
    </div>
  );
}
