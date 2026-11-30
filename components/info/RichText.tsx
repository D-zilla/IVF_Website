import Link from "next/link";
import { Fragment } from "react";

const LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Renders plain text with inline [label](/path) links. */
export function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  LINK_RE.lastIndex = 0;
  while ((match = LINK_RE.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const [, label, href] = match;
    const external = href.startsWith("http");
    parts.push(
      external ? (
        <a key={match.index} href={href} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-orange underline-offset-2 hover:underline">
          {label}
        </a>
      ) : (
        <Link key={match.index} href={href} className="font-semibold text-brand-orange underline-offset-2 hover:underline">
          {label}
        </Link>
      ),
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts.map((p, i) => <Fragment key={i}>{p}</Fragment>)}</>;
}

/** Strips [label](/path) link syntax, leaving the label (for JSON-LD and llms.txt). */
export function plainText(text: string): string {
  return text.replace(LINK_RE, "$1");
}
