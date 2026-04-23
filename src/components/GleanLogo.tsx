import { cn } from "@/lib/cn";

export function GleanLogo({ className, size = 18 }: { className?: string; size?: number }) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-[5px] font-semibold text-white",
        className,
      )}
      style={{
        background: "var(--glean)",
        width: size,
        height: size,
        fontSize: Math.round(size * 0.62),
        letterSpacing: "-0.02em",
      }}
    >
      g
    </span>
  );
}

export function ForesightAvatar({ size = 28 }: { size?: number }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-full font-semibold text-white shrink-0"
      style={{
        background: "var(--glean)",
        width: size,
        height: size,
        fontSize: Math.round(size * 0.46),
        letterSpacing: "-0.02em",
      }}
      aria-hidden
    >
      F
    </span>
  );
}
