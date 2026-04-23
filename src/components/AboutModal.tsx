"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

export function AboutModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 fade-in"
      style={{ background: "rgba(10,10,10,0.42)" }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl max-w-[560px] w-full p-7 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-[#737373] hover:text-[#0a0a0a] hover:bg-[#fafafa] rounded-md transition-colors"
          aria-label="Close"
        >
          <X size={16} />
        </button>
        <h2 className="text-[17px] font-semibold tracking-tight mb-5">
          About this demo
        </h2>
        <div className="space-y-4 text-[13.5px] leading-[1.6] text-[#262626]">
          <p>
            <strong className="font-semibold">What is this?</strong> A prototype
            of Foresight by Glean, built as a take-home for Glean&rsquo;s FDPM
            role.
          </p>
          <p>
            <strong className="font-semibold">What should I do?</strong> In the
            left rail under &ldquo;Foresight,&rdquo; you&rsquo;ll see four
            conversations that Contract Sentinel — Foresight&rsquo;s first
            agent — initiated overnight. Click any conversation to see what the
            agent found. Type anything you want in the chat bar to respond; the
            agent&rsquo;s responses are generated live by Claude.
          </p>
          <p>
            <strong className="font-semibold">What&rsquo;s real vs. simulated?</strong>{" "}
            The agent&rsquo;s reasoning and responses are real Claude API calls.
            The contract parsing, event monitoring, and triggered-clause
            detection are powered by fixture data representing what the agent
            would produce in production. Actions like &ldquo;send notice&rdquo;
            are simulated with clear affordances — no real emails are sent.
          </p>
          <p>
            <strong className="font-semibold">Who&rsquo;s Marcus?</strong> A
            composite persona grounded in 20+ field interviews conducted on a
            $3.9B highway megaproject in Virginia. He isn&rsquo;t real. The
            pain points are.
          </p>
        </div>
      </div>
    </div>
  );
}
