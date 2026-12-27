import React from "react";
import { splitTextWithScriptureRefs, type ParsedScriptureRef } from "@/lib/scripture-ref";

/**
 * Strips inline markdown markers (`***`, `**`, `*`, `` ` ``) cleanly to plain text,
 * including any stray unmatched delimiter so raw asterisks never leak into PDFs or metadata.
 */
export function stripMarkdown(raw: string): string {
  if (!raw) return "";
  return raw
    .replace(/\*\*\*([^*]+)\*\*\*/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*\n]+)\*/g, "$1")
    .replace(/`([^`\n]+)`/g, "$1")
    .replace(/\*+/g, "")
    .replace(/`+/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

const INLINE_TOKEN_RE = /(\*\*\*[^*]+\*\*\*|\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`\n]+`)/g;

function renderTextOrRefs(
  plain: string,
  keyPrefix: string,
  onScriptureRefClick?: (ref: ParsedScriptureRef) => void
): React.ReactNode {
  if (!onScriptureRefClick) return plain;
  const segs = splitTextWithScriptureRefs(plain);
  if (segs.length === 1 && segs[0].kind === "text") return plain;
  return segs.map((seg, idx) =>
    seg.kind === "text" ? (
      <React.Fragment key={`${keyPrefix}-${idx}`}>{seg.text}</React.Fragment>
    ) : (
      <button
        key={`${keyPrefix}-ref-${idx}`}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onScriptureRefClick(seg.ref);
        }}
        className="inline font-inherit text-[var(--primary)] dark:text-[#93aee8] underline decoration-dotted decoration-[var(--gold)] decoration-2 underline-offset-2 hover:bg-[var(--gold-soft)]/70 rounded px-0.5 transition cursor-pointer"
        title={`Open ${seg.ref.label} (BSB)`}
      >
        {seg.text}
      </button>
    )
  );
}

/**
 * Safely parses inline markdown (`***bold italic***`, `**bold**`, `*italic*`,
 * `` `code` ``) into React JSX nodes without `dangerouslySetInnerHTML`.
 * Sweeps any stray unmatched `*` or `` ` `` from surrounding text nodes.
 * Optionally turns explicit Bible references into 1-tap clickable buttons.
 */
export function RichText({
  text,
  className,
  onScriptureRefClick,
}: {
  text: string | undefined | null;
  className?: string;
  onScriptureRefClick?: (ref: ParsedScriptureRef) => void;
}) {
  if (!text) return null;

  const parts = text.split(INLINE_TOKEN_RE);
  const nodes = parts.map((part, i) => {
    if (!part) return null;
    if (part.startsWith("***") && part.endsWith("***") && part.length > 6) {
      return (
        <strong key={i}>
          <em>{renderTextOrRefs(part.slice(3, -3).replace(/\*+/g, ""), `bi-${i}`, onScriptureRefClick)}</em>
        </strong>
      );
    }
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={i}>
          {renderTextOrRefs(part.slice(2, -2).replace(/\*+/g, ""), `b-${i}`, onScriptureRefClick)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={i}>
          {renderTextOrRefs(part.slice(1, -1).replace(/\*+/g, ""), `i-${i}`, onScriptureRefClick)}
        </em>
      );
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={i}
          className="px-1 py-0.5 rounded bg-[var(--surface)] font-mono text-[0.9em]"
        >
          {renderTextOrRefs(part.slice(1, -1), `c-${i}`, onScriptureRefClick)}
        </code>
      );
    }
    // Sweep any stray unmatched markdown delimiters from plain text
    const cleaned = part.replace(/\*+/g, "").replace(/`+/g, "");
    return <React.Fragment key={i}>{renderTextOrRefs(cleaned, `t-${i}`, onScriptureRefClick)}</React.Fragment>;
  });

  if (className) {
    return <span className={className}>{nodes}</span>;
  }
  return <>{nodes}</>;
}
