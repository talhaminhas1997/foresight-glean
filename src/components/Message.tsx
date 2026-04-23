import { ForesightAvatar } from "./GleanLogo";
import { renderMarkdown, hasSimulatedSentinel } from "@/lib/renderMessage";
import { Info } from "lucide-react";
import type { Message as MessageType } from "@/types/foresight";

export function Message({ message }: { message: MessageType }) {
  if (message.role === "user") {
    return (
      <div className="flex justify-end fade-in">
        <div className="max-w-[78%] bg-[#f3f4ff] rounded-2xl rounded-tr-md px-4 py-2.5">
          <div className="message-prose text-[14px]">
            {renderMarkdown(message.content)}
          </div>
        </div>
      </div>
    );
  }

  const showSimulatedCaption =
    message.simulated || hasSimulatedSentinel(message.content);

  return (
    <div className="flex gap-3 fade-in">
      <ForesightAvatar size={28} />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-[12.5px] font-semibold text-[#0a0a0a]">
            Contract Sentinel
          </span>
          <span className="text-[11px] text-[#737373]">· Foresight</span>
        </div>
        <div className="message-prose">
          {renderMarkdown(message.content)}
        </div>
        {showSimulatedCaption && (
          <div className="mt-2 flex items-center gap-1.5 text-[11.5px] text-[#737373] italic">
            <Info size={11} />
            Action simulated — no real action taken in this prototype.
          </div>
        )}
      </div>
    </div>
  );
}

export function TypingIndicator() {
  return (
    <div className="flex gap-3 fade-in">
      <ForesightAvatar size={28} />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-[12.5px] font-semibold text-[#0a0a0a]">
            Contract Sentinel
          </span>
          <span className="text-[11px] text-[#737373]">· Foresight</span>
        </div>
        <div className="flex items-center gap-1.5 h-5">
          <span
            className="typing-dot w-1.5 h-1.5 rounded-full"
            style={{ background: "#a3a3a3" }}
          />
          <span
            className="typing-dot w-1.5 h-1.5 rounded-full"
            style={{ background: "#a3a3a3" }}
          />
          <span
            className="typing-dot w-1.5 h-1.5 rounded-full"
            style={{ background: "#a3a3a3" }}
          />
          <span className="ml-2 text-[11.5px] text-[#737373]">
            Contract Sentinel is typing…
          </span>
        </div>
      </div>
    </div>
  );
}
