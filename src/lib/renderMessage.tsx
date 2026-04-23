import { Fragment, type ReactNode } from "react";

/**
 * Lightweight markdown renderer for agent + user messages.
 * Supports: paragraphs, blockquotes (>), horizontal rules (---), ordered/unordered lists,
 * **bold**, *italic*, `code`. Strips the [ACTION_SIMULATED] sentinel — the caller handles that.
 */
export function renderMarkdown(raw: string): ReactNode {
  const text = raw.replace(/\[ACTION_SIMULATED\]\s*$/m, "").trimEnd();
  const lines = text.split("\n");

  const blocks: ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Horizontal rule
    if (/^---+\s*$/.test(line)) {
      blocks.push(<hr key={key++} />);
      i++;
      continue;
    }

    // Blockquote (consecutive `>`-prefixed lines)
    if (line.startsWith(">")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].startsWith(">")) {
        quoteLines.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }
      blocks.push(
        <blockquote key={key++}>{renderParagraphs(quoteLines)}</blockquote>,
      );
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, ""));
        i++;
      }
      blocks.push(
        <ol key={key++}>
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    // Unordered list
    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, ""));
        i++;
      }
      blocks.push(
        <ul key={key++}>
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    // Blank line
    if (line.trim() === "") {
      i++;
      continue;
    }

    // Paragraph (consecutive non-blank, non-special lines)
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].startsWith(">") &&
      !/^---+\s*$/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !/^\s*[-*]\s+/.test(lines[i])
    ) {
      paraLines.push(lines[i]);
      i++;
    }
    blocks.push(<p key={key++}>{renderInline(paraLines.join(" "))}</p>);
  }

  return blocks;
}

function renderParagraphs(lines: string[]): ReactNode {
  // Group consecutive non-blank lines into paragraphs
  const out: ReactNode[] = [];
  let buf: string[] = [];
  let key = 0;
  const flush = () => {
    if (buf.length > 0) {
      out.push(<p key={key++}>{renderInline(buf.join(" "))}</p>);
      buf = [];
    }
  };
  for (const l of lines) {
    if (l.trim() === "") flush();
    else buf.push(l);
  }
  flush();
  return out;
}

/**
 * Inline parser: **bold**, *italic*, `code`. Naive but sufficient for the fixtures.
 */
function renderInline(text: string): ReactNode {
  // Tokenize on the three delimiters
  const tokens: { type: "text" | "bold" | "italic" | "code"; value: string }[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) {
      tokens.push({ type: "text", value: text.slice(last, m.index) });
    }
    const t = m[0];
    if (t.startsWith("**")) tokens.push({ type: "bold", value: t.slice(2, -2) });
    else if (t.startsWith("`")) tokens.push({ type: "code", value: t.slice(1, -1) });
    else tokens.push({ type: "italic", value: t.slice(1, -1) });
    last = m.index + t.length;
  }
  if (last < text.length) tokens.push({ type: "text", value: text.slice(last) });

  return (
    <Fragment>
      {tokens.map((tok, i) => {
        if (tok.type === "bold") return <strong key={i}>{tok.value}</strong>;
        if (tok.type === "italic") return <em key={i}>{tok.value}</em>;
        if (tok.type === "code") return <code key={i}>{tok.value}</code>;
        return <Fragment key={i}>{tok.value}</Fragment>;
      })}
    </Fragment>
  );
}

export function hasSimulatedSentinel(raw: string): boolean {
  return /\[ACTION_SIMULATED\]/.test(raw);
}
