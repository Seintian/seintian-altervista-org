import React from "react";

// Renders inline markdown-style `code` tokens as subtle monospace spans.
export function formatCodeSpans(text: string): React.ReactNode {
  if (!text || typeof text !== "string") return text;
  if (!text.includes("`")) return text;

  const parts = text.split(/(`[^`]+`)/g);

  return parts.map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      const code = part.slice(1, -1);
      return (
        <code
          key={index}
          className="rounded-sm border border-[var(--rule)] bg-[var(--surface-muted)] px-1 py-0.5 font-mono text-[0.86em] text-[var(--ink)] [overflow-wrap:anywhere]"
        >
          {code}
        </code>
      );
    }
    return part;
  });
}
