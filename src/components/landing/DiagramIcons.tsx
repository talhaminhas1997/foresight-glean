/**
 * Hand-crafted SVG icons for the diagram entities + agents + sources.
 *
 * Design intent: thin 1.5px stroke, muted indigo (var(--glean-indigo)),
 * geometric / engineering feel — no generic stacks-of-paper.
 */

const INDIGO = "#343CED";

const STROKE = {
  stroke: INDIGO,
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  fill: "none",
};

export function EntityIcon({ kind }: { kind: string }) {
  const size = 16;
  switch (kind) {
    case "drawings":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...STROKE}>
          <path d="M3 3 L17 3 L17 17 L3 17 Z" />
          <path d="M3 8 L17 8" />
          <path d="M8 8 L8 17" />
          <circle cx={12} cy={12} r={1.5} />
        </svg>
      );
    case "rfis":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...STROKE}>
          <circle cx={10} cy={10} r={7} />
          <path d="M7.5 8.5 A2.5 2.5 0 0 1 12.5 8.5 Q12.5 10 10 11.2 L10 12" />
          <circle cx={10} cy={14.5} r={0.6} fill={INDIGO} stroke="none" />
        </svg>
      );
    case "schedules":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...STROKE}>
          <path d="M3 5 L17 5 L17 17 L3 17 Z" />
          <path d="M3 9 L17 9" />
          <path d="M6 3 L6 6" />
          <path d="M14 3 L14 6" />
          <rect x={5.5} y={11} width={3} height={1.8} rx={0.3} fill={INDIGO} stroke="none" />
          <rect x={9.5} y={13.5} width={5} height={1.8} rx={0.3} fill={INDIGO} stroke="none" opacity={0.55} />
        </svg>
      );
    case "submittals":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...STROKE}>
          <path d="M5 3 L14 3 L17 6 L17 17 L5 17 Z" />
          <path d="M14 3 L14 6 L17 6" />
          <path d="M7.5 11 L9.5 13 L13 9.5" />
        </svg>
      );
    case "contracts":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...STROKE}>
          <path d="M5 3 L15 3 L15 17 L5 17 Z" />
          <path d="M7.5 7 L12.5 7" />
          <path d="M7.5 10 L12.5 10" />
          <path d="M7.5 13 L10.5 13" />
          <circle cx={14.5} cy={14.5} r={1.8} />
        </svg>
      );
    case "changes":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...STROKE}>
          <path d="M4 7 L14 7 L14 5 L17 8 L14 11 L14 9 L4 9 Z" />
          <path d="M16 13 L6 13 L6 11 L3 14 L6 17 L6 15 L16 15 Z" />
        </svg>
      );
    case "bids":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...STROKE}>
          <path d="M10 3 L3 8 L3 17 L17 17 L17 8 Z" />
          <path d="M10 3 L10 8" />
          <path d="M3 8 L17 8" />
          <path d="M7.5 12 L12.5 12" />
        </svg>
      );
    default:
      return null;
  }
}

export function AgentIcon({ kind }: { kind: string }) {
  const size = 18;
  switch (kind) {
    case "rfi":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...STROKE}>
          <path d="M3 5 L17 5 L17 13 L11 13 L8 16 L8 13 L3 13 Z" />
          <path d="M7 8 L13 8" />
          <path d="M7 10.5 L11 10.5" />
        </svg>
      );
    case "submittal":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...STROKE}>
          <path d="M4 3 L14 3 L16 5 L16 17 L4 17 Z" />
          <path d="M14 3 L14 5 L16 5" />
          <path d="M7 12 L9 14 L13 9.5" />
        </svg>
      );
    case "schedule":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...STROKE}>
          <path d="M3 16 L3 4 L17 4" />
          <path d="M6 16 L6 12" />
          <path d="M9 16 L9 9" />
          <path d="M12 16 L12 7" />
          <path d="M15 16 L15 10" />
          <circle cx={15} cy={10} r={1.3} fill={INDIGO} stroke="none" />
        </svg>
      );
    case "risk":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...STROKE}>
          <path d="M10 3 L17 16 L3 16 Z" />
          <path d="M10 8 L10 12" />
          <circle cx={10} cy={14} r={0.6} fill={INDIGO} stroke="none" />
        </svg>
      );
    case "field":
      return (
        <svg width={size} height={size} viewBox="0 0 20 20" {...STROKE}>
          <path d="M10 3 C7 3 5 5 5 8 C5 12 10 17 10 17 C10 17 15 12 15 8 C15 5 13 3 10 3 Z" />
          <circle cx={10} cy={8} r={1.8} />
        </svg>
      );
    default:
      return null;
  }
}

/**
 * Text-mark fallback for source logos. Renders a small colored tile
 * with the first letter of the source name in Glean-ish palette.
 */
export function SourceMark({ name }: { name: string }) {
  // Deterministic tinted background per source
  const palette: Record<string, string> = {
    Autodesk: "#FFB380",
    Procore: "#FFAE5E",
    "Oracle P6": "#F87171",
    Box: "#60A5FA",
    SharePoint: "#0078D4",
    Egnyte: "#F97316",
    Dropbox: "#3B82F6",
  };
  const bg = palette[name] ?? "#A78BFA";
  const letter = name[0];
  return (
    <div
      className="w-5 h-5 rounded-[4px] flex items-center justify-center text-white text-[10px] font-semibold shrink-0"
      style={{ background: bg }}
      aria-hidden
    >
      {letter}
    </div>
  );
}
