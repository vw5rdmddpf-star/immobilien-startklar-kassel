import Link from "next/link";
import type { ReactNode } from "react";

/** Sicherer Mini-Markdown-Renderer für eigene Inhalte (##, ###, Listen, **fett**, *kursiv*, [Link](/pfad)). */
function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let i = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const t = m[0];
    if (t.startsWith("**")) out.push(<strong key={`${key}${i++}`}>{t.slice(2, -2)}</strong>);
    else if (t.startsWith("[")) {
      const [, label, href] = /\[([^\]]+)\]\(([^)]+)\)/.exec(t)!;
      out.push(href.startsWith("/") ? <Link key={`${key}${i++}`} href={href}>{label}</Link> : <a key={`${key}${i++}`} href={href} rel="noopener noreferrer">{label}</a>);
    } else out.push(<em key={`${key}${i++}`}>{t.slice(1, -1)}</em>);
    last = m.index + t.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ source }: { source: string }) {
  const blocks = source.trim().split(/\n{2,}/);
  return (
    <div className="prose-isk">
      {blocks.map((b, i) => {
        const k = `b${i}`;
        if (b.startsWith("### ")) return <h3 key={k}>{inline(b.slice(4), k)}</h3>;
        if (b.startsWith("## ")) return <h2 key={k}>{inline(b.slice(3), k)}</h2>;
        const lines = b.split("\n");
        if (lines.every((l) => l.startsWith("- ")))
          return <ul key={k}>{lines.map((l, j) => <li key={j}>{inline(l.slice(2), `${k}l${j}`)}</li>)}</ul>;
        return <p key={k}>{inline(b, k)}</p>;
      })}
    </div>
  );
}
