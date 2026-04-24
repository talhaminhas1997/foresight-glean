"use client";

import { useCallback, useState } from "react";
import { OrientationHeader } from "@/components/OrientationHeader";
import { LeftRail } from "@/components/LeftRail";
import { WelcomeState } from "@/components/WelcomeState";
import { ChatView } from "@/components/ChatView";
import { getConversation } from "@/lib/fixtures/conversations";
import type {
  ConversationId,
  Message as MessageType,
} from "@/types/foresight";

type ConversationState = {
  messages: MessageType[];
};

export default function Home() {
  const [activeId, setActiveId] = useState<ConversationId | null>(null);
  const [readIds, setReadIds] = useState<Set<ConversationId>>(new Set());
  const [state, setState] = useState<Record<string, ConversationState>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSelect = useCallback((id: ConversationId) => {
    setActiveId(id);
    setError(null);
    setReadIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    setState((prev) => {
      if (prev[id]) return prev;
      const conv = getConversation(id);
      if (!conv) return prev;
      return {
        ...prev,
        [id]: {
          messages: [
            {
              id: `${id}-opening`,
              role: "assistant",
              content: conv.openingMessage,
            },
          ],
        },
      };
    });
  }, []);

  const handleSend = useCallback(
    async (content: string) => {
      if (!activeId) return;
      const userMsg: MessageType = {
        id: `${activeId}-${Date.now()}-u`,
        role: "user",
        content,
      };

      setError(null);
      setBusy(true);

      // Append user message synchronously
      const currentMessages = [
        ...(state[activeId]?.messages ?? []),
        userMsg,
      ];

      setState((prev) => ({
        ...prev,
        [activeId]: { messages: currentMessages },
      }));

      // Prepare placeholder for assistant streaming
      const assistantId = `${activeId}-${Date.now()}-a`;
      let buffer = "";

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            conversationId: activeId,
            messages: currentMessages.map((m) => ({
              role: m.role,
              content: m.content,
            })),
          }),
        });

        if (!res.ok || !res.body) {
          let msg = "I'm having trouble reaching my reasoning system. Try again?";
          try {
            const data = await res.json();
            if (data?.error) msg = data.error;
          } catch {
            /* ignore */
          }
          throw new Error(msg);
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let leftover = "";

        // Insert empty assistant message before streaming so user sees position
        setState((prev) => ({
          ...prev,
          [activeId]: {
            messages: [
              ...currentMessages,
              { id: assistantId, role: "assistant", content: "" },
            ],
          },
        }));

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          const chunk = leftover + decoder.decode(value, { stream: true });
          const events = chunk.split("\n\n");
          leftover = events.pop() ?? "";

          for (const evt of events) {
            const lines = evt.split("\n");
            let eventName = "message";
            let dataStr = "";
            for (const line of lines) {
              if (line.startsWith("event: ")) eventName = line.slice(7).trim();
              else if (line.startsWith("data: ")) dataStr = line.slice(6);
            }
            if (!dataStr) continue;
            let data: unknown;
            try {
              data = JSON.parse(dataStr);
            } catch {
              continue;
            }

            if (eventName === "delta") {
              const d = data as { text: string };
              buffer += d.text;
              setState((prev) => {
                const msgs = prev[activeId]?.messages ?? [];
                const updated = msgs.map((m) =>
                  m.id === assistantId ? { ...m, content: buffer } : m,
                );
                return { ...prev, [activeId]: { messages: updated } };
              });
            } else if (eventName === "error") {
              const d = data as { message: string };
              throw new Error(
                d.message ||
                  "I'm having trouble reaching my reasoning system. Try again?",
              );
            }
          }
        }
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : "I'm having trouble reaching my reasoning system. Try again?";
        setError(msg);
        // Remove placeholder if it's empty
        setState((prev) => {
          const msgs = prev[activeId]?.messages ?? [];
          const filtered = msgs.filter(
            (m) => !(m.id === assistantId && m.content === ""),
          );
          return { ...prev, [activeId]: { messages: filtered } };
        });
      } finally {
        setBusy(false);
      }
    },
    [activeId, state],
  );

  const activeMessages = activeId ? state[activeId]?.messages ?? [] : [];

  return (
    <div className="h-screen flex flex-col">
      <OrientationHeader />
      <div className="flex-1 flex min-h-0">
        <LeftRail
          activeId={activeId}
          onSelect={handleSelect}
          readIds={readIds}
        />
        <main className="flex-1 flex flex-col min-w-0 bg-white">
          {activeId ? (
            <ChatView
              conversationId={activeId}
              messages={activeMessages}
              onSend={handleSend}
              busy={busy}
              error={error}
            />
          ) : (
            <>
              <div className="border-b border-[#ececec] px-6 py-3">
                <div className="text-[14px] font-semibold text-[#0a0a0a]">
                  Glean Assistant
                </div>
                <div className="text-[11.5px] text-[#737373]">
                  Home
                </div>
              </div>
              <WelcomeState />
            </>
          )}
        </main>
      </div>
    </div>
  );
}
