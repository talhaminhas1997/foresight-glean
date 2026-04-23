import { Sparkles, ArrowRight } from "lucide-react";

const SUGGESTIONS = [
  "Summarize today's standups",
  "Find VDOT correspondence from last week",
  "Draft a response to Sarah Miller",
];

export function WelcomeState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 py-10">
      <div className="max-w-[640px] w-full">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Sparkles size={18} style={{ color: "var(--glean)" }} />
          <span
            className="text-[11px] uppercase tracking-[0.14em] font-medium"
            style={{ color: "var(--glean)" }}
          >
            Glean Assistant
          </span>
        </div>
        <h1 className="text-[28px] sm:text-[32px] font-semibold tracking-tight text-center text-[#0a0a0a] mb-2">
          How can I help, Marcus?
        </h1>
        <p className="text-[14px] text-[#737373] text-center mb-8">
          Or open one of the four conversations Foresight surfaced overnight.
        </p>
        <div className="flex flex-col gap-2 max-w-[440px] mx-auto">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              className="group w-full text-left px-4 py-3 rounded-lg border border-[#e5e5e5] hover:border-[#d4d4d4] hover:bg-[#fafafa] transition-colors flex items-center justify-between"
            >
              <span className="text-[13.5px] text-[#262626]">{s}</span>
              <ArrowRight
                size={14}
                className="text-[#a3a3a3] group-hover:text-[#525252] transition-colors"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
