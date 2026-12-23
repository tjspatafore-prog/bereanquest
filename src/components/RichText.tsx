import React from "react";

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

/**
 * Safely parses inline markdown (`***bold italic***`, `**bold**`, `*italic*`,
 * `` `code` ``) into React JSX nodes without `dangerouslySetInnerHTML`.
 * Sweeps any stray unmatched `*` or `` ` `` from surrounding text nodes.
 */
export function RichText({
  text,
  className,
}: {
  text: string | undefined | null;
  className?: string;
}) {
  if (!text) return null;

  const parts = text.split(INLINE_TOKEN_RE);
  const nodes = parts.map((part, i) => {
    if (!part) return null;
    if (part.startsWith("***") && part.endsWith("***") && part.length > 6) {
      return (
        <strong key={i}>
          <em>{part.slice(3, -3).replace(/\*+/g, "")}</em>
        </strong>
      );
    }
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={i}>{part.slice(2, -2).replace(/\*+/g, "")}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return <em key={i}>{part.slice(1, -1).replace(/\*+/g, "")}</em>;
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={i}
          className="px-1 py-0.5 rounded bg-[var(--surface)] font-mono text-[0.9em]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    // Sweep any stray unmatched markdown delimiters from plain text
    const cleaned = part.replace(/\*+/g, "").replace(/`+/g, "");
    return <React.Fragment key={i}>{cleaned}</React.Fragment>;
  });

  if (className) {
    return <span className={className}>{nodes}</span>;
  }
  return <>{nodes}</>;
}
